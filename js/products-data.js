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
  { id: "poignee", label: "Poignées / Handles" },
  { id: "porte-cle", label: "Porte-clés / Keychain" },
  { id: "tumbler", label: "Tumbler" }
];

const PRODUCTS = [  {
    id: "accessoire-1-lastiques-paquet-de-20",
    category: "accessoire",
    name: "Élastiques (paquet de 20)",
    price: 3,
    wrap: null,
    placeholder: true,
    creator: "",
    description: "",
    photos: [
      "assets/placeholder.svg"
    ]
  },
  {
    id: "medaille-1-plaque-25-x-20-cm",
    category: "medaille",
    name: "Plaque 25 x 20 cm",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "Philippe Slater",
    description: "Plaque à sublimer pour afficher tes médailles.\nFormat 25 cm de large x 20 cm de haut.",
    photos: [
      "templates/medaille/Plaque%2025%20x%2020%20cm_25/photos/PXL_20261130_172324312.jpg",
      "templates/medaille/Plaque%2025%20x%2020%20cm_25/photos/PXL_20261130_172355012.jpg"
    ]
  },
  {
    id: "medaille-2-support-m-daille-modulaire",
    category: "medaille",
    name: "Support à médaille modulaire",
    price: 4,
    wrap: null,
    placeholder: false,
    creator: "",
    description: "",
    photos: [
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/PXL_20261117_001654092.mp4",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/PXL_20261130_172406876.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/PXL_20261130_172413101.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/PXL_20261130_172427059.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/PXL_20261130_172446272.jpg",
      "templates/medaille/Support%20à%20médaille%20modulaire_4/photos/PXL_20261130_172449890.jpg"
    ]
  },
  {
    id: "poignee-1-poign-e-mod-le-1",
    category: "poignee",
    name: "Poignée modèle 1",
    price: 15,
    wrap: null,
    placeholder: true,
    creator: "",
    description: "",
    photos: [
      "assets/placeholder.svg"
    ]
  },
  {
    id: "poignee-2-poign-e-mod-le-2",
    category: "poignee",
    name: "Poignée modèle 2",
    price: 15,
    wrap: null,
    placeholder: true,
    creator: "",
    description: "",
    photos: [
      "assets/placeholder.svg"
    ]
  },
  {
    id: "poignee-3-poign-e-mod-le-3",
    category: "poignee",
    name: "Poignée modèle 3",
    price: 15,
    wrap: null,
    placeholder: true,
    creator: "",
    description: "",
    photos: [
      "assets/placeholder.svg"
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
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/AQBM_V1_25/photos/1.jpg",
      "templates/tumbler/AQBM_V1_25/photos/2.jpg",
      "templates/tumbler/AQBM_V1_25/photos/3.jpg",
      "templates/tumbler/AQBM_V1_25/photos/4.jpg",
      "templates/tumbler/AQBM_V1_25/photos/5.png",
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
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/AQBM_V2_25/photos/1.jpg",
      "templates/tumbler/AQBM_V2_25/photos/2.jpg",
      "templates/tumbler/AQBM_V2_25/photos/3.jpg",
      "templates/tumbler/AQBM_V2_25/photos/4.jpg",
      "templates/tumbler/AQBM_V2_25/photos/5.png",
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
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/AQBM_V3_25/photos/1.jpg",
      "templates/tumbler/AQBM_V3_25/photos/2.jpg",
      "templates/tumbler/AQBM_V3_25/photos/3.jpg",
      "templates/tumbler/AQBM_V3_25/photos/4.jpg",
      "templates/tumbler/AQBM_V3_25/photos/5.png",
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
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/AQBM_V4_25/photos/1.png",
      "templates/tumbler/AQBM_V4_25/photos/2.jpg",
      "templates/tumbler/AQBM_V4_25/photos/3.jpg"
    ]
  },
  {
    id: "tumbler-5-club-v1",
    category: "tumbler",
    name: "Club V1",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/Club_V1_25/photos/1.jpg",
      "templates/tumbler/Club_V1_25/photos/2.jpg",
      "templates/tumbler/Club_V1_25/photos/3.jpg",
      "templates/tumbler/Club_V1_25/photos/4.jpg",
      "templates/tumbler/Club_V1_25/photos/5.png",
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
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/Club_V2_25/photos/1.png",
      "templates/tumbler/Club_V2_25/photos/2.jpg",
      "templates/tumbler/Club_V2_25/photos/3.jpg"
    ]
  },
  {
    id: "tumbler-7-club-v3",
    category: "tumbler",
    name: "Club V3",
    price: 30,
    wrap: null,
    placeholder: false,
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/Club_V3_30/photos/1.png",
      "templates/tumbler/Club_V3_30/photos/2.jpg",
      "templates/tumbler/Club_V3_30/photos/3.jpg"
    ]
  },
  {
    id: "tumbler-8-fqst-v1",
    category: "tumbler",
    name: "FQST V1",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/FQST_V1_25/photos/1.png",
      "templates/tumbler/FQST_V1_25/photos/2.jpg",
      "templates/tumbler/FQST_V1_25/photos/3.jpg"
    ]
  },
  {
    id: "tumbler-9-fqst-v2",
    category: "tumbler",
    name: "FQST V2",
    price: 25,
    wrap: null,
    placeholder: false,
    creator: "",
    description: "",
    photos: [
      "templates/tumbler/FQST_V2_25/photos/1.jpg",
      "templates/tumbler/FQST_V2_25/photos/2.jpg",
      "templates/tumbler/FQST_V2_25/photos/3.jpg",
      "templates/tumbler/FQST_V2_25/photos/4.jpg",
      "templates/tumbler/FQST_V2_25/photos/5.png",
      "templates/tumbler/FQST_V2_25/photos/7.jpg",
      "templates/tumbler/FQST_V2_25/photos/8.jpg"
    ]
  }
];
