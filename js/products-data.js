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

const CATEGORIES = [
  { id: "accessoire", label: "Accessoires / Accessories" },
  { id: "medaille", label: "Médailles / Medals" },
  { id: "porte-cle", label: "Porte-clés / Keychain" },
  { id: "tumbler", label: "Tumbler" }
];

const PRODUCTS = [  {
    id: "accessoire-1-lastiques-paquet-de-20",
    category: "accessoire",
    name: "Élastiques (paquet de 20)",
    price: 3,
    wrap: null,
    placeholder: false,
    creator: "",
    promo: "",
    priceNote: "",
    colors: "Vert, Jaune, Bleu, Rouge, Mixte",
    description: "",
    photos: [
      "templates/accessoire/Élastiques%20(paquet%20de%2020)_3/photos/1.jpg",
      "templates/accessoire/Élastiques%20(paquet%20de%2020)_3/photos/2.jpg",
      "templates/accessoire/Élastiques%20(paquet%20de%2020)_3/photos/3.jpg",
      "templates/accessoire/Élastiques%20(paquet%20de%2020)_3/photos/4.jpg",
      "templates/accessoire/Élastiques%20(paquet%20de%2020)_3/photos/5.jpg",
      "templates/accessoire/Élastiques%20(paquet%20de%2020)_3/photos/6.jpg"
    ]
  },
  {
    id: "medaille-1-centre-du-mur-m-dailles",
    category: "medaille",
    name: "Centre du mur à médailles",
    price: 45,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "le centre complet",
    colors: "",
    description: "Le centre du mur à médailles : 6 hexagones de couleur autour d'une plaque à sublimer de 25 cm de large x 20 cm de haut.\nLes supports à médaille (hexagones noirs) se placent tout autour. Ils sont vendus séparément.",
    photos: [
      "templates/medaille/Centre%20du%20mur%20à%20médailles_45/photos/1.jpg",
      "templates/medaille/Centre%20du%20mur%20à%20médailles_45/photos/2.jpg"
    ]
  },
  {
    id: "medaille-2-support-m-daille-modulaire",
    category: "medaille",
    name: "Support à médaille modulaire",
    price: 4,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "35 $ pour 10",
    priceNote: "chacun",
    colors: "",
    description: "Support hexagonal pour accrocher une médaille. Ajoutes-en autant que tu veux autour du centre pour monter ton mur à médailles.\n4 $ chacun, ou 35 $ pour 10.\nLe centre (6 hexagones de couleur + plaque 25 x 20 cm, 45 $) n'est pas compris : il est vendu séparément.",
    photos: [
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/1.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/2.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/3.mp4",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/4.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/5.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/6.jpg"
    ]
  },
  {
    id: "porte-cle-1-porte-cl",
    category: "porte-cle",
    name: "Porte clé",
    price: 3,
    wrap: null,
    placeholder: true,
    creator: "",
    promo: "",
    priceNote: "",
    colors: "",
    description: "",
    photos: [
      "assets/placeholder.svg"
    ]
  },
  {
    id: "tumbler-1-aqbm-v1",
    category: "tumbler",
    name: "AQBM V1",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo de l'AQBM, des joueurs de foosball, une balle et une fleur de lys.",
    photos: [
      "templates/tumbler/AQBM_V1_25/photos/1.jpg",
      "templates/tumbler/AQBM_V1_25/photos/2.jpg",
      "templates/tumbler/AQBM_V1_25/photos/3.jpg",
      "templates/tumbler/AQBM_V1_25/photos/4.jpg",
      "templates/tumbler/AQBM_V1_25/photos/5.png",
      "templates/tumbler/AQBM_V1_25/photos/6.png",
      "templates/tumbler/AQBM_V1_25/photos/7.jpg",
      "templates/tumbler/AQBM_V1_25/photos/8.jpg"
    ]
  },
  {
    id: "tumbler-2-aqbm-v2",
    category: "tumbler",
    name: "AQBM V2",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo de l'AQBM.",
    photos: [
      "templates/tumbler/AQBM_V2_25/photos/1.jpg",
      "templates/tumbler/AQBM_V2_25/photos/2.jpg",
      "templates/tumbler/AQBM_V2_25/photos/3.jpg",
      "templates/tumbler/AQBM_V2_25/photos/4.jpg",
      "templates/tumbler/AQBM_V2_25/photos/5.png",
      "templates/tumbler/AQBM_V2_25/photos/6.png",
      "templates/tumbler/AQBM_V2_25/photos/7.jpg",
      "templates/tumbler/AQBM_V2_25/photos/8.jpg"
    ]
  },
  {
    id: "tumbler-3-aqbm-v3",
    category: "tumbler",
    name: "AQBM V3",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo de l'AQBM, des joueurs de babyfoot et des tiges bleues, sur fond blanc.",
    photos: [
      "templates/tumbler/AQBM_V3_25/photos/1.jpg",
      "templates/tumbler/AQBM_V3_25/photos/2.jpg",
      "templates/tumbler/AQBM_V3_25/photos/3.jpg",
      "templates/tumbler/AQBM_V3_25/photos/4.jpg",
      "templates/tumbler/AQBM_V3_25/photos/5.png",
      "templates/tumbler/AQBM_V3_25/photos/6.png",
      "templates/tumbler/AQBM_V3_25/photos/7.jpg",
      "templates/tumbler/AQBM_V3_25/photos/8.jpg"
    ]
  },
  {
    id: "tumbler-4-aqbm-v4",
    category: "tumbler",
    name: "AQBM V4",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo de l'AQBM, une fleur de lys et un motif de points bleus.",
    photos: [
      "templates/tumbler/AQBM_V4_25/photos/1.png",
      "templates/tumbler/AQBM_V4_25/photos/2.png",
      "templates/tumbler/AQBM_V4_25/photos/3.jpg",
      "templates/tumbler/AQBM_V4_25/photos/4.jpg"
    ]
  },
  {
    id: "tumbler-5-club-v1",
    category: "tumbler",
    name: "Club V1",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo du Club de babyfoot Québec et des fleurs de lys, sur fond blanc.",
    photos: [
      "templates/tumbler/Club_V1_25/photos/1.jpg",
      "templates/tumbler/Club_V1_25/photos/2.jpg",
      "templates/tumbler/Club_V1_25/photos/3.jpg",
      "templates/tumbler/Club_V1_25/photos/4.jpg",
      "templates/tumbler/Club_V1_25/photos/5.png",
      "templates/tumbler/Club_V1_25/photos/6.png",
      "templates/tumbler/Club_V1_25/photos/7.jpg",
      "templates/tumbler/Club_V1_25/photos/8.jpg"
    ]
  },
  {
    id: "tumbler-6-club-v2",
    category: "tumbler",
    name: "Club V2",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo du Club de babyfoot Québec, des joueurs de babyfoot bleu marine, des fleurs de lys et des touches d'or.",
    photos: [
      "templates/tumbler/Club_V2_25/photos/1.png",
      "templates/tumbler/Club_V2_25/photos/2.png",
      "templates/tumbler/Club_V2_25/photos/3.jpg",
      "templates/tumbler/Club_V2_25/photos/4.jpg"
    ]
  },
  {
    id: "tumbler-7-club-v3",
    category: "tumbler",
    name: "Club V3",
    price: 30,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo du Club de babyfoot Québec, la silhouette de la ville de Québec (Château Frontenac, pont) et des joueurs de babyfoot, en bleu marine, blanc et or.",
    photos: [
      "templates/tumbler/Club_V3_30/photos/1.png",
      "templates/tumbler/Club_V3_30/photos/2.png",
      "templates/tumbler/Club_V3_30/photos/3.jpg",
      "templates/tumbler/Club_V3_30/photos/4.jpg"
    ]
  },
  {
    id: "tumbler-8-fqst-v1",
    category: "tumbler",
    name: "FQST V1",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo de la FQST (Fédération québécoise de soccer sur table), des joueurs de babyfoot et des fleurs de lys, en noir et jaune.",
    photos: [
      "templates/tumbler/FQST_V1_25/photos/1.png",
      "templates/tumbler/FQST_V1_25/photos/2.png",
      "templates/tumbler/FQST_V1_25/photos/3.jpg",
      "templates/tumbler/FQST_V1_25/photos/4.jpg"
    ]
  },
  {
    id: "tumbler-9-fqst-v2",
    category: "tumbler",
    name: "FQST V2",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    promo: "",
    priceNote: "",
    colors: "",
    description: "Tumbler 20 oz avec logo de la FQST (Fédération québécoise de soccer sur table), des joueurs de babyfoot, des fleurs de lys et des traits jaunes.",
    photos: [
      "templates/tumbler/FQST_V2_25/photos/1.jpg",
      "templates/tumbler/FQST_V2_25/photos/2.jpg",
      "templates/tumbler/FQST_V2_25/photos/3.jpg",
      "templates/tumbler/FQST_V2_25/photos/4.jpg",
      "templates/tumbler/FQST_V2_25/photos/5.png",
      "templates/tumbler/FQST_V2_25/photos/6.png",
      "templates/tumbler/FQST_V2_25/photos/7.jpg",
      "templates/tumbler/FQST_V2_25/photos/8.jpg"
    ]
  }
];
