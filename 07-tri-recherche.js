// Chapitre 07 — Tri et recherche
// Notions : O(n) vs O(n²), algorithmes classiques, fonctions natives
// Exos 1 à 3 obligatoires — Exos 4 à 6 facultatifs

/**
 * Retourne l'indice de la valeur dans le tableau, ou -1 si absente.
 * Sans .indexOf().
 */
export const rechercheLineaire = (tableau, valeur) => {
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === valeur) {
      return i;
    }
  }
  return -1;
};

/**
 * Recherche dichotomique sur un tableau TRIÉ.
 * Retourne l'indice ou -1.
 */
export const rechercheDict = (tableau, valeur) => {
  let gauche = 0;
  let droite = tableau.length - 1;
  let milieu = 0;
  while (gauche <= droite) {
    milieu = Math.floor((gauche + droite) / 2);
    if (tableau[milieu] === valeur) {
      return milieu;
    }
    if (tableau[milieu] < valeur) {
      gauche = milieu + 1;
    } else {
      droite = milieu - 1;
    }
  }
  return -1;
};

/**
 * Tri à bulles. Retourne un nouveau tableau trié.
 * Ne modifie pas le tableau original.
 */
export const triBulles = (tableau) => {
  let temp = 0;
  for (let i = 0; i < tableau.length; i++) {
    for (let j = 0; j < tableau.length - i - 2; j++) {
      if (tableau[j] > tableau[j + 1]) {
        temp = tableau[j];
        tableau[j] = tableau[j + 1];
        tableau[j + 1] = temp;
      }
    }
  }
  return tableau;
};

/**
 * [FACULTATIF] Génère un tableau aléatoire de taille éléments,
 * mesure le temps de rechercheLineaire vs rechercheDict
 * avec console.time / console.timeEnd.
 * Pas de test Jest — c'est une exploration.
 */
/**
 * [FACULTATIF] Génère un tableau aléatoire de taille éléments,
 * mesure le temps de rechercheLineaire vs rechercheDict
 * avec console.time / console.timeEnd.
 * Pas de test Jest pour cet exercice — c'est une exploration.
 * @param {number} taille
 */
export const comparerTemps = (taille) => {
  let tab = [];
  for (let i = 0; i < taille; i++) {
    tab.push(Math.floor(Math.random() * 100));
  }
  tab.sort((a, b) => a - b);
  console.time("lineaire");
  rechercheLineaire(tab);
  console.timeEnd("lineaire");
  console.time("dicho");
  rechercheDict(tab);
  console.timeEnd("dicho");
};

// En exécutant : comparerTemps(1000000);
/* On obtient lineaire : 3.552ms et dicho: 0.043ms
L'algorithme lineaire est beaucoup plus long que l'algo dichotomique*/

/**
 * [FACULTATIF] Refaire les exo 1 et 3 avec les fonctions natives
 * .indexOf() et .sort(). Comparer les deux versions en commentaire.
 */
export const rechercheNative = (tableau, valeur) => {
  return tableau.indexOf(valeur);
};
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const triNatif = (tableau) => {
  return tableau.toSorted((a, b) => a - b);
};

/**
 * [FACULTATIF] Réimplémenter les méthodes natives sans les utiliser.
 */
export const myIncludes = (tableau, valeur) => {
  for (const element of tableau) {
    if (element === valeur) {
      return true;
    }
  }
  return false;
};
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const myIndexOf = (tableau, valeur) => {}; //même fonction que rechercheLineaire ou rechercheDict
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const myStartsWith = (chaine, prefixe) => {
  const chaineSplit = chaine.toLowerCase().split("");
  console.log(chaineSplit);
  const prefixeSplit = prefixe.toLowerCase().split("");
  console.log(prefixeSplit);
  for (let i = 0; i < prefixe.length; i++) {
    if (prefixeSplit[i] !== chaineSplit[i]) {
      return false;
    }
  }
  return true;
};

myStartsWith("bonjour", "bon");
