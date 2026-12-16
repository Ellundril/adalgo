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
  it("renvoie l'indice de la valeur trouvée si la valeur est présente", () => {
    const tableau = [3, 7, 2, 9];
    const valeur = 7;
    const result = rechercheLineaire(tableau, valeur);
    expect(result).toBe(1);
  });
  it("renvoie -1 si la valeur n'est pas dans le tableau", () => {
    const tableau = [3, 7, 2, 9];
    const valeur = 8;
    const result = rechercheLineaire(tableau, valeur);
    expect(result).toBe(-1);
  });
  it("renvoie -1 si le tableau est vide", () => {
    const tableau = [];
    const valeur = 8;
    const result = rechercheLineaire(tableau, valeur);
    expect(result).toBe(-1);
  });
});

describe("rechercheDict", () => {
  it("retourne l'indice de la valeur trouvée lorsque la valeur est présente", () => {
    const tableau = [1, 3, 5, 7, 9];
    const valeur = 7;
    const result = rechercheDict(tableau, valeur);
    expect(result).toBe(3);
  });
  it("retourne l'indice -1 si la valeur n'est pas dans le tableau", () => {
    const tableau = [1, 3, 5, 7, 9];
    const valeur = 8;
    const result = rechercheDict(tableau, valeur);
    expect(result).toBe(-1);
  });
  it("retourne l'indice -1 si le tableau est vide", () => {
    const tableau = [1, 3, 5, 7, 9];
    const valeur = 8;
    const result = rechercheDict(tableau, valeur);
    expect(result).toBe(-1);
  });
});

describe("triBulles", () => {
  it("retourne un tableau trié dans l'ordre croissant", () => {
    const tableau = [3, 7, 2, 9];
    const result = triBulles(tableau);
    expect(result).toEqual([2, 3, 7, 9]);
  });
  it("retourne le même tableau si il est déjà trié", () => {
    const tableau = [2, 3, 7, 9];
    const result = triBulles(tableau);
    expect(result).toEqual([2, 3, 7, 9]);
  });
  it("retourne un tableau vide si le tableau de base est vide", () => {
    const tableau = [];
    const result = triBulles(tableau);
    expect(result).toEqual([]);
  });
});

describe("rechercheNative", () => {
  it("renvoie l'indice de la valeur trouvée si la valeur est présente", () => {
    const tableau = [3, 7, 2, 9];
    const valeur = 7;
    const result = rechercheNative(tableau, valeur);
    expect(result).toBe(1);
  });
  it("renvoie -1 si la valeur n'est pas dans le tableau", () => {
    const tableau = [3, 7, 2, 9];
    const valeur = 8;
    const result = rechercheNative(tableau, valeur);
    expect(result).toBe(-1);
  });
  it("renvoie -1 si le tableau est vide", () => {
    const tableau = [];
    const valeur = 8;
    const result = rechercheNative(tableau, valeur);
    expect(result).toBe(-1);
  });
});

describe("triNatif", () => {
  it("retourne un tableau trié dans l'ordre croissant", () => {
    const tableau = [3, 7, 2, 9];
    const result = triNatif(tableau);
    expect(result).toEqual([2, 3, 7, 9]);
  });
  it("retourne le même tableau si il est déjà trié", () => {
    const tableau = [2, 3, 7, 9];
    const result = triNatif(tableau);
    expect(result).toEqual([2, 3, 7, 9]);
  });
  it("retourne un tableau vide si le tableau de base est vide", () => {
    const tableau = [];
    const result = triNatif(tableau);
    expect(result).toEqual([]);
  });
});

describe("myIncludes", () => {
  it("retourne true si la valeur cherchée est présente dans le tableau", () => {
    const tableau = ["a", "b", "c"];
    const valeur = "b";
    const result = myIncludes(tableau, valeur);
    expect(result).toBe(true);
  });
  it("retourne false si la valeur cherchée n'est pas présente dans le tableau", () => {
    const tableau = ["a", "b", "c"];
    const valeur = "r";
    const result = myIncludes(tableau, valeur);
    expect(result).toBe(false);
  });
  it("retourne false si le tableau est vide", () => {
    const tableau = [];
    const valeur = "r";
    const result = myIncludes(tableau, valeur);
    expect(result).toBe(false);
  });
});

describe("myIndexOf", () => {
  it.todo("à compléter");
});

describe("myStartsWith", () => {
  it("retourne true si la chaine de caractère commence par le préfixe", () => {
    const chaine = "bonjour";
    const prefixe = "bon";
    const result = myStartsWith(chaine, prefixe);
    expect(result).toBe(true);
  });
  it("retourne true si la chaine de caractère commence par le préfixe même si la casse est différente", () => {
    const chaine = "Bonjour";
    const prefixe = "bon";
    const result = myStartsWith(chaine, prefixe);
    expect(result).toBe(true);
  });
  it("retourne false si la chaine de caractère ne commence pas par le préfixe", () => {
    const chaine = "Bonjour";
    const prefixe = "bin";
    const result = myStartsWith(chaine, prefixe);
    expect(result).toBe(false);
  });
});
