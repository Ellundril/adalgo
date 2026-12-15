import {
  rechercheLineaire,
  rechercheDict,
  triBulles,
  rechercheNative,
  triNatif,
  myIncludes,
  myIndexOf,
  myStartsWith,
} from "./07-tri-recherche.js";

// Fichier de test vide — tu écris tout.
// Pour chaque fonction, pense à tester :
// - le cas normal
// - la valeur absente / tableau vide
// - les cas limites (premier élément, dernier élément, un seul élément)

describe("rechercheLineaire", () => {
  it.todo(
    "renvoie l'indice de la valeur trouvée si la valeur est présente",
    () => {
      const tableau = [3, 7, 2, 9];
      const valeur = 7;
      const result = rechercheLineaire(tableau, valeur);
      expect(result).toBe(1);
    },
  );
  it.todo("renvoie -1 si la valeur n'est pas dans le tableau", () => {
    const tableau = [3, 7, 2, 9];
    const valeur = 8;
    const result = rechercheLineaire(tableau, valeur);
    expect(result).toBe(-1);
  });
  it.todo("renvoie -1 si le tableau est vide", () => {
    const tableau = [];
    const valeur = 8;
    const result = rechercheLineaire(tableau, valeur);
    expect(result).toBe(-1);
  });
});

describe("rechercheDict", () => {
  it.todo(
    "retourne l'indice de la valeur trouvée lorsque la valeur est présente",
    () => {
      const tableau = [1, 3, 5, 7, 9];
      const valeur = 7;
      const result = rechercheDict(tableau, valeur);
      expect(result).toBe(3);
    },
  );
  it.todo("retourne l'indice -1 si la valeur n'est pas dans le tableau", () => {
    const tableau = [1, 3, 5, 7, 9];
    const valeur = 8;
    const result = rechercheDict(tableau, valeur);
    expect(result).toBe(-1);
  });
  it.todo("retourne l'indice -1 si le tableau est vide", () => {
    const tableau = [1, 3, 5, 7, 9];
    const valeur = 8;
    const result = rechercheDict(tableau, valeur);
    expect(result).toBe(-1);
  });
});

describe("triBulles", () => {
  it.todo("retourne un tableau trié dans l'ordre croissant", () => {
    const tableau = [3, 7, 2, 9];
    const result = triBulles(tableau);
    expect(result).toEqual([2, 3, 7, 9]);
  });
  it.todo("retourne le même tableau si il est déjà trié", () => {
    const tableau = [2, 3, 7, 9];
    const result = triBulles(tableau);
    expect(result).toEqual([2, 3, 7, 9]);
  });
  it.todo("retourne un tableau vide si le tableau de base est vide", () => {
    const tableau = [];
    const result = triBulles(tableau);
    expect(result).toEqual([]);
  });
});

describe("rechercheNative", () => {
  it.todo("à compléter");
});

describe("triNatif", () => {
  it.todo("à compléter");
});

describe("myIncludes", () => {
  it.todo("à compléter");
});

describe("myIndexOf", () => {
  it.todo("à compléter");
});

describe("myStartsWith", () => {
  it.todo("à compléter");
});
