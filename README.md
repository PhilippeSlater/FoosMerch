# Babyfoot Merch

Site web statique (vitrine) pour présenter ton merch de babyfoot :
tumblers, poignées, porte-clés… n'importe quelle catégorie. Chaque produit a un
bouton "Voir les photos" qui ouvre une galerie de tes photos.

Il n'y a **pas de panier ni de commande en ligne** : le site invite les gens à
te contacter par courriel (philippe.slater@gmail.com) ou sur Facebook.
Ces coordonnées sont dans `index.html`.

## Ouvrir le site

**Double-clique sur `scripts/voir-le-site.bat`** pour prévisualiser en local
(`http://localhost:8080`). N'ouvre pas `index.html` directement en double-clic.

## Mettre le site en ligne gratuitement (Render)

Render offre un hébergement gratuit pour les sites statiques, mais il faut
passer par un dépôt Git (pas de glisser-déposer direct comme Netlify Drop).

1. **Mets le projet sur GitHub** (si ce n'est pas déjà fait) :
   ```
   git init
   git add .
   git commit -m "Premier envoi du site"
   ```
   Crée ensuite un dépôt sur [github.com/new](https://github.com/new) et
   suis les instructions de GitHub pour y pousser ce dossier (`git remote
   add origin ...` puis `git push`).

2. Sur [render.com](https://render.com), crée un compte, puis **New +** →
   **Static Site**, et connecte le dépôt GitHub que tu viens de créer.

3. Paramètres de déploiement :
   - **Build Command** : laisse vide (aucune compilation nécessaire).
   - **Publish Directory** : `.` (la racine du dépôt, là où se trouve
     `index.html`).

4. Clique **Create Static Site**. Render te donne une URL en
   `https://ton-site.onrender.com` — c'est ton site, en ligne et gratuit.

## Ajouter un produit

1. Crée un dossier pour le produit, dans sa catégorie :

   ```
   templates/<categorie>/NomDuModele_Prix/photos/
   ```

   Exemple : `templates/porte-cle/Vagues-Bleues_12.50/photos/` — mets tes
   photos directement dans `photos/`. Sans prix dans le nom du dossier
   (`NomDuModele` seulement), le site affiche "Prix sur demande".

2. **(Optionnel)** Ajoute le design plat seul à côté de `photos/` :
   `templates/<categorie>/NomDuModele_Prix/wrap.png` (`.jpg`, `.jpeg`,
   `.webp` aussi). Il apparaît en première photo de la galerie.

3. **(Optionnel)** Ajoute une fiche `info.txt` à côté de `photos/` :

   ```
   Createur: Philippe Slater
   Description: Plaque à sublimer pour afficher tes médailles.
   Peut continuer sur plusieurs lignes.
   ```

   Le créateur s'affiche sur la carte du produit ("Design : …"), la
   description dans la fenêtre de détails. Laisse vide ce que tu ne veux
   pas afficher. Sans photos, le produit s'affiche quand même avec une
   image "Photos à venir".

4. Double-clique sur `scripts/build.bat` pour régénérer `js/products-data.js`.

## Ajouter une catégorie

Chaque dossier dans `templates/` est une catégorie (un onglet sur le site).
Pour en ajouter une, crée simplement un nouveau dossier (ex :
`templates/sous-verre/`), mets-y des produits et relance `build.bat`.

Le nom de l'onglet vient du fichier `nom.txt` dans le dossier de la catégorie
(ex : `Porte-clés / Keychain`). Sans ce fichier, le nom du dossier est
utilisé. Une catégorie sans produit n'affiche pas d'onglet.

## Structure du projet

```
index.html                       page principale (coordonnées de contact ici)
css/style.css                    style du site
js/products-data.js              catalogue généré automatiquement (ne pas éditer)
js/gallery.js                    galerie de photos (flèches, zoom)
js/main.js                       onglets, grilles produits, fenêtre de photos
templates/<categorie>/nom.txt    nom de l'onglet affiché
templates/<categorie>/<Produit>/photos/  photos du produit
templates/<categorie>/<Produit>/wrap.*   optionnel : le design plat seul
scripts/voir-le-site.bat         prévisualiser le site en local
scripts/build.bat                régénérer le catalogue
scripts/generate-catalog.ps1     script appelé par build.bat
scripts/serveur-local.ps1        petit serveur local utilisé par voir-le-site.bat
```
