## Classes d'équivalence

| Type d'entrée | Valides | Invalides |
|---|---|---|
| Plage (min..max) | 1 | **2** (< min, > max) |
| Série finie (1 à 4) | 1 | **2** |
| Ensemble {a, b, c} | 1 | **1** |
| « Doit être » | 1 | **1** |

- **Booléen** : c'est une condition « doit être » seulement si FAUX est **invalide**. Sinon, c'est un ensemble sans classe invalide.
- Si une partie d'une classe est traitée différemment, on **subdivise** la classe.
- **Valides** : on couvre le max de classes par cas. **Invalides** : **un cas par classe**, pour éviter le masquage.
- **WECT** = max(|A|, |B|, |C|) cas. **SECT** = |A| × |B| × |C| cas.

## Valeurs frontalières

- **BLB, LB, UB, AUB**. Exemple pour 3..15 : **2, 3, 15, 16**. Pour une plage de réels −1.0..1.0 : −1.001, −1.0, 1.0, 1.001.
- **Limites (n variables)** : **4n + 1** cas. **Pires cas** : **5ⁿ**. **Robustesse** : on ajoute min− et max+.
- **Différence avec les classes** : une valeur **quelconque** par classe vs des valeurs **sur et autour des bornes**. Les deux techniques sont complémentaires.

## Autres techniques (à reconnaître)

- **Cause-effet** : causes et effets booléens, qui mènent à une table de décision. Contraintes : **E** exactement un, **I** au moins un, **O** au plus un, **R** requiert, **M** masque.
- **Fautes logiques** : ENF, CNF, TOF, **ORF** (ET ↔ OU), COF, CIF, CRF. **Masquage** : dans AB, si B = faux, A ne compte plus.
- **COTS** : petit → classes et frontières ; gros → profils d'utilisation et statistiques. Il faut aussi tester le **glue code**.

## Exercice d'examen (obj. 18), en 5 étapes

1. **a)** Classes valides et invalides par paramètre (EC1, EC2…).
2. **b)** Paramètres où les frontières sont pertinentes (les plages, pas les ensembles).
3. **c)** BLB, LB, UB, AUB, plus les frontières **internes** si on subdivise.
4. **d)** Tableau : ID | classes | frontières | entrées | sortie attendue.
5. **e)** Tableau de traçabilité : chaque classe et chaque frontière avec ses cas.
