// =====================================================================
//  LISTE DES LIEUX DE ZIAR
//  Pour ajouter un lieu : copier un bloc { ... }, le coller en dessous,
//  puis changer les informations. Mettre la photo dans le dossier « photos ».
//  audio : le fichier audio du lieu (ex. "audios/ali-marie-pouye.m4a"), facultatif.
//          Sans audio, le bouton « Écouter » lit la fiche à voix haute.
//  audioLangue : la langue de l'audio (par défaut « wolof »).
//  region : la région (Dakar, Thiès, Saint-Louis…) – sert à classer les lieux
//  lat / lng : les chiffres donnés par Google Maps (ex. 14.675945, -17.454717)
// =====================================================================
const SITES = [
  {
    id: "gougne-fall",
    nom: "Mausolée de Alioune Fall dit Gougne Guente",
    personne: "Alioune Fall dit Gougne Guente",
    region: "Dakar",
    ville: "Dakar",
    quartier: "Soumbédioune",
    cimetiere: "Cimetière des Abattoirs (« Bétoire »)",
    lat: 14.675945,
    lng: -17.454717,
    photo: "photos/gougne-fall.jpg",
    description: "EXEMPLE À MODIFIER : Ici repose Alioune Fall dit Gougne Guente. Venez vous recueillir et prier pour lui.",
    repere: "EXEMPLE À MODIFIER : tombe blanche en carreaux, avec une plaque en marbre « Aimé et adoré Gougne Fall – Repose ici – Priez pour lui ».",
    visite: "Tous les jours",
    contact: ""
  },
  {
    id: "ameth-diagne",
    nom: "Lieu de Ameth Diagne (Dahira)",
    personne: "Ameth Diagne",
    region: "Dakar",
    ville: "Dakar",
    quartier: "Soumbédioune",
    cimetiere: "Cimetière des Abattoirs (« Bétoire »)",
    lat: 14.675758,
    lng: -17.453739,
    photo: "photos/ameth-diagne.jpg",
    description: "EXEMPLE À MODIFIER : Lieu de recueillement de Ameth Diagne, lié au dahira. Venez vous recueillir et prier.",
    repere: "EXEMPLE À MODIFIER : petit bâtiment carrelé avec une porte métallique verte, sous un grand arbre, à environ 100 m du mausolée de Alioune Fall dit Gougne Guente.",
    visite: "Tous les jours",
    contact: ""
  },
  {
    id: "mame-libasse-niang",
    nom: "Mausolée de Mame Libasse Niang",
    personne: "Mame Libasse Niang",
    region: "Dakar",
    ville: "Dakar",
    quartier: "Soumbédioune",
    cimetiere: "Cimetière des Abattoirs (« Bétoire »)",
    lat: 14.674071,
    lng: -17.456952,
    photo: "photos/mame-libasse-niang.jpg",
    description: "EXEMPLE À MODIFIER : Ici repose Mame Libasse Niang. Venez vous recueillir et prier pour lui.",
    repere: "EXEMPLE À MODIFIER : enclos carrelé blanc avec une porte blanche à losanges ; une petite photo est fixée au-dessus de la porte.",
    visite: "Tous les jours",
    contact: ""
  },
  {
    id: "tafsir-abdoulaye-diallo",
    nom: "Mausolée de Tafsir Abdoulaye Diallo",
    personne: "Tafsir Abdoulaye Diallo",
    region: "Dakar",
    ville: "Dakar",
    quartier: "Soumbédioune",
    cimetiere: "Cimetière des Abattoirs (« Bétoire »)",
    lat: 14.674556,
    lng: -17.455491,
    photo: "photos/tafsir-abdoulaye-diallo.jpg",
    description: "EXEMPLE À MODIFIER : Ici repose Tafsir Abdoulaye Diallo. Venez vous recueillir et prier pour lui.",
    repere: "EXEMPLE À MODIFIER : enclos en carreaux blancs marbrés avec une porte noire en forme d'arc, sous un abri au toit en pente, à côté d'un grand arbre.",
    visite: "Tous les jours",
    contact: ""
  },
  {
    id: "ali-marie-pouye",
    nom: "Mausolée de Ali Marie Pouye",
    personne: "Ali Marie Pouye",
    region: "Dakar",
    ville: "Dakar",
    quartier: "Petit Mbao",
    cimetiere: "",
    lat: 14.731938,
    lng: -17.331398,
    photo: "photos/ali-marie-pouye.jpg",
    description: "EXEMPLE À MODIFIER : Ici repose Ali Marie Pouye. Venez vous recueillir et prier pour lui.",
    repere: "EXEMPLE À MODIFIER : tombe en carreaux blancs et gris, avec une plaque « Ici repose Ali Marie Pouye » en arabe et en français, près d'un mur en briques.",
    visite: "Tous les jours",
    contact: ""
  }
];
