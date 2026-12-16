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

## EXERCICE 3 - triBulles(tableau)

VARIABLES
tableau: TABLEAU d'ENTIERS
i: ENTIER
j: ENTIER
temp: ENTIER

```
DEBUT
    temp <- 0
    POUR i <- 0 à longueur de tableau - 1
        POUR j <- 0 à longueur de tableau - i - 2
            SI tableau[j] > tableau[j+1] ALORS
                temp <- tableau[j]
                tableau[j] <- tableau[j+1]
                tableau[j+1] <- temp
            FIN_SI
        FIN POUR
    FIN POUR
    RETOURNER tableau
FIN
```
