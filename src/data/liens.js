// liens.js : la navigation, ton adresse de contact et tes réseaux.
// Change l'adresse courriel et les réseaux ici : tout le site se met à jour.

export const nom = 'Bafing';

// À REMPLACER par ta vraie adresse.
export const courriel = 'ton.adresse@exemple.com';

// Ton CV : dépose le fichier dans public/cv/ puis écris son chemin ici, par exemple '/cv/cv-bafing.pdf'.
// Tant que c'est null, le lien vers le CV n'est pas affiché.
export const cv = null;

// Réseaux affichés dans la section Contact. Retire ou ajoute des lignes.
export const reseaux = [
  { nom: 'GitHub', lien: 'https://github.com/LuckyyKid' },
  { nom: 'LinkedIn', lien: '#' }, // à remplacer
];

// Les liens de la navigation (l'ancre # renvoie à l'id de chaque section).
export const navigation = [
  { ancre: '#projets', fr: 'Projets', en: 'Projects' },
  { ancre: '#parcours', fr: 'Parcours', en: 'Journey' },
  { ancre: '#a-propos', fr: 'À propos', en: 'About' },
  { ancre: '#contact', fr: 'Contact', en: 'Contact' },
];
