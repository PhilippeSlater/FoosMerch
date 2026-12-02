# Scanne chaque sous-dossier de templates/ (chaque dossier = une categorie,
# ex: templates/tumbler, templates/medaille, templates/porte-cle) et regenere
# js/products-data.js a partir des photos trouvees.
#
# Le nom de l'onglet affiche sur le site = le nom du dossier de categorie
# (tirets/soulignes -> espaces, premiere lettre en majuscule). Pour un nom
# precis (accents, etc.), mets ce nom dans templates/<categorie>/nom.txt.
#
# Structure attendue par produit :
#   templates/<categorie>/<NomDuModele_Prix>/photos/0001.jpg, 0002.jpg, ...
#     (tes photos finies, deposees directement - aucun traitement)
#     Le dossier "photo" (singulier) fonctionne aussi, au cas ou.
#   templates/<categorie>/<NomDuModele_Prix>/wrap.*   (optionnel - le design
#     plat seul, ajoute tel quel en premiere image de la galerie)
#
# Convention de nommage du DOSSIER produit :
#   NomDuModele_Prix   ex: Vagues-Bleues_24.99
#   NomDuModele        (sans prix -> affichera "Prix sur demande")
#
# Fiche du produit (optionnelle) : templates/<categorie>/<NomDuModele_Prix>/info.txt
#   Createur: Nom de la personne qui a fait le design
#   Prix-note: chacun   (optionnel, s'ecrit apres le prix : "4,00 $ chacun")
#   Promo: 35 $ pour 10   (optionnel, affiche sous le prix)
#   Couleurs: Vert, Jaune, Bleu, Rouge, Mixte   (optionnel, separees par des virgules)
#   Description: Texte libre, peut continuer
#   sur plusieurs lignes jusqu'a la fin du fichier.
#
# Un dossier produit sans photos ni wrap s'affiche quand meme, avec une image
# "Photos a venir" (assets/placeholder.svg) : pratique pour annoncer un produit
# et son prix avant d'avoir les photos.

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$wrapExtensions = @(".jpg", ".jpeg", ".png", ".webp")
$videoExtensions = @(".mp4", ".webm", ".mov")

# Tri "naturel" : les nombres sont compares comme des nombres, donc 2.jpg
# passe avant 10.jpg (un tri alphabetique mettrait 10 avant 2).
$naturalSort = { [regex]::Replace($_.Name, "\d+", { param($m) $m.Value.PadLeft(10, "0") }) }

function Get-NameAndPrice($folderName) {
    $lastUnderscore = $folderName.LastIndexOf("_")
    if ($lastUnderscore -ge 0) {
        $possiblePrice = $folderName.Substring($lastUnderscore + 1)
        $price = $null
        if ([double]::TryParse($possiblePrice, [System.Globalization.NumberStyles]::Float, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$price)) {
            $namePart = $folderName.Substring(0, $lastUnderscore)
            $name = ($namePart -replace "[-_]", " ").Trim()
            return @{ name = $name; price = $price }
        }
    }
    $name = ($folderName -replace "[-_]", " ").Trim()
    return @{ name = $name; price = $null }
}

function Js-String($s) {
    return $s -replace '\\', '\\\\' -replace '"', '\"' -replace "`r", '' -replace "`n", '\n'
}

# Lit info.txt : "Createur:" (ou Créateur / Creator) sur une ligne, puis
# "Description:" dont le texte continue jusqu'a la fin du fichier.
function Get-ProductInfo($productDir) {
    $result = @{ creator = ""; promo = ""; priceNote = ""; colors = ""; description = "" }
    $file = Join-Path $productDir "info.txt"
    if (-not (Test-Path $file)) { return $result }
    $inDescription = $false
    $descLines = New-Object System.Collections.Generic.List[string]
    foreach ($line in (Get-Content -Path $file -Encoding UTF8)) {
        if ($inDescription) { $descLines.Add($line); continue }
        if ($line -match '^\s*(Cr.ateur|Creator)\s*:\s*(.*)$') {
            $result.creator = $Matches[2].Trim()
        } elseif ($line -match '^\s*Prix[- ]?note\s*:\s*(.*)$') {
            $result.priceNote = $Matches[1].Trim()
        } elseif ($line -match '^\s*Promo\s*:\s*(.*)$') {
            $result.promo = $Matches[1].Trim()
        } elseif ($line -match '^\s*(Couleurs?|Colou?rs?)\s*:\s*(.*)$') {
            $result.colors = $Matches[2].Trim()
        } elseif ($line -match '^\s*Description\s*:\s*(.*)$') {
            $inDescription = $true
            $descLines.Add($Matches[1])
        }
    }
    $result.description = ([string]::Join("`n", $descLines)).Trim()
    return $result
}

$entries = New-Object System.Collections.Generic.List[string]
$categoryEntries = New-Object System.Collections.Generic.List[string]
$totalFound = 0

$templatesDir = Join-Path $root "templates"
$categoryDirs = @()
if (Test-Path $templatesDir) { $categoryDirs = Get-ChildItem -Path $templatesDir -Directory | Sort-Object Name }

foreach ($catDirItem in $categoryDirs) {
    $cat = $catDirItem.Name
    $catDir = $catDirItem.FullName
    $catId = ($cat -replace '[^a-zA-Z0-9]+','-').ToLower().Trim('-')
    if (-not $catId) { $catId = "categorie" }

    $labelFile = Join-Path $catDir "nom.txt"
    if (Test-Path $labelFile) {
        $catLabel = (Get-Content -Path $labelFile -Encoding UTF8 -TotalCount 1).Trim()
    } else {
        $catLabel = ($cat -replace "[-_]", " ").Trim()
        if ($catLabel.Length -gt 0) { $catLabel = $catLabel.Substring(0,1).ToUpper() + $catLabel.Substring(1) }
    }
    $categoryEntries.Add("  { id: `"$catId`", label: `"$(Js-String $catLabel)`" }")

    $productDirs = Get-ChildItem -Path $catDir -Directory | Sort-Object $naturalSort
    $countThisCategory = 0

    $i = 0
    foreach ($productDir in $productDirs) {
        # Accepte le dossier "photos" (recommande) ou "photo" (au singulier,
        # une faute de frappe facile a faire) - les deux sont scannes.
        $photoFiles = @()
        foreach ($folderName in @("photos", "photo")) {
            $dir = Join-Path $productDir.FullName $folderName
            if (Test-Path $dir) {
                $filesHere = Get-ChildItem -Path $dir -File |
                    Where-Object { ($wrapExtensions + $videoExtensions) -contains $_.Extension.ToLower() } |
                    # Un wrap.* mis dans photos/ passe quand meme en premier.
                    Sort-Object @{ Expression = { $_.BaseName -ne "wrap" } }, $naturalSort |
                    ForEach-Object { [PSCustomObject]@{ Name = $_.Name; Folder = $folderName } }
                $photoFiles += $filesHere
            }
        }

        $wrapFile = $null
        foreach ($ext in $wrapExtensions) {
            $candidate = Join-Path $productDir.FullName "wrap$ext"
            if (Test-Path $candidate) { $wrapFile = Get-Item $candidate; break }
        }

        $meta = Get-ProductInfo $productDir.FullName
        $isPlaceholder = ($photoFiles.Count -eq 0 -and -not $wrapFile)
        if ($isPlaceholder) {
            Write-Host "[$cat/$($productDir.Name)] pas encore de photos : image 'Photos a venir' utilisee."
        }

        $i++
        $info = Get-NameAndPrice $productDir.Name
        $id = "$catId-$i-$(($info.name -replace '[^a-zA-Z0-9]+','-').ToLower().Trim('-'))"
        $priceJs = if ($null -ne $info.price) { $info.price.ToString([System.Globalization.CultureInfo]::InvariantCulture) } else { "null" }

        $imagePaths = @()
        $wrapJsPath = "null"
        if ($wrapFile) {
            $wrapRel = "templates/$cat/$($productDir.Name)/$($wrapFile.Name)" -replace " ", "%20"
            $imagePaths += $wrapRel
            $wrapJsPath = "`"$wrapRel`""
        }
        foreach ($f in $photoFiles) {
            $imagePaths += "templates/$cat/$($productDir.Name)/$($f.Folder)/$($f.Name)" -replace " ", "%20"
        }
        if ($isPlaceholder) { $imagePaths += "assets/placeholder.svg" }
        $placeholderJs = if ($isPlaceholder) { "true" } else { "false" }
        $photosJs = [string]::Join(",`r`n", ($imagePaths | ForEach-Object { "      `"$_`"" }))

        $entries.Add(@"
  {
    id: "$id",
    category: "$catId",
    name: "$(Js-String $info.name)",
    price: $priceJs,
    wrap: $wrapJsPath,
    placeholder: $placeholderJs,
    creator: "$(Js-String $meta.creator)",
    promo: "$(Js-String $meta.promo)",
    priceNote: "$(Js-String $meta.priceNote)",
    colors: "$(Js-String $meta.colors)",
    description: "$(Js-String $meta.description)",
    photos: [
$photosJs
    ]
  }
"@)
        $countThisCategory++
        $totalFound++
    }

    Write-Host "[$cat] $countThisCategory produit(s) pret(s)"
}

$outFile = Join-Path $root "js\products-data.js"

$header = @"
/*
  Ce fichier est genere automatiquement par scripts/generate-catalog.ps1
  (lance via scripts/build.bat).

  NE PAS EDITER A LA MAIN - tes changements seraient ecrases
  au prochain lancement du script.

  Pour ajouter un produit :
    1. Cree templates/<categorie>/<NomDuModele_Prix>/photos/ et mets tes photos
       (une nouvelle <categorie> cree automatiquement un nouvel onglet).
    2. (optionnel) Ajoute templates/<categorie>/<NomDuModele_Prix>/wrap.png
       pour montrer aussi le design plat seul.
    3. Lance scripts/build.bat (il regenere ce fichier).
  Voir README.md.
*/

const PRODUCTS = [
"@

$footer = @"

];
"@

if ($entries.Count -eq 0) {
    $body = ""
} else {
    $body = [string]::Join(",`r`n", $entries)
}

$categoriesJs = "const CATEGORIES = [`r`n" + [string]::Join(",`r`n", $categoryEntries) + "`r`n];`r`n`r`n"
$content = $header.Replace("const PRODUCTS = [", $categoriesJs + "const PRODUCTS = [") + $body + $footer
Set-Content -Path $outFile -Value $content -Encoding UTF8

Write-Host ""
Write-Host "Catalogue regenere : $totalFound produit(s) au total."
Write-Host "Fichier ecrit : $outFile"
