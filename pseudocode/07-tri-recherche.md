# TRI et RECHERCHE

## Exercice 1 - rechercheLineraire(tableau, valeur)

```
VARIABLES
tableau : TABLEAU d'ENTIERS
valeur : ENTIER
i: ENTIER

DEBUT
    POUR i<- 0 à longueur de tableau - 1
        SI tableau[i] == valeur ALORS
            RETOURNER i
        FIN_SI
    FIN_POUR
    RETOURNER -1
FIN
```

## Exercice 2 - rechercheDict(tableau, valeur)

VARIABLES
tableau : TABLEAU d'ENTIERS **trié**
droite: ENTIER
gauche: ENTIER
milieu: ENTIER
valeur : ENTIER
i: ENTIER

```
DEBUT
    gauche <- 0
    droite <- longueur de tableau - 1
    TANT QUE gauche <= droite
        milieu <- ARRONDI ENTIER((droite + gauche)/2)
        SI tableau[milieu] == valeur ALORS
            RETOURNER milieu
        FIN_SI
        SI tableau[milieu] < valeur ALORS
            gauche <- milieu + 1
        ELSE
            droite <- milieu - 1
        FIN_SI
    FIN TANT QUE
    RETOURNER -1
FIN
```
