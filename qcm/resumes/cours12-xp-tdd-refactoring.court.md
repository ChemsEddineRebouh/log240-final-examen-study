## XP

- Pour des **exigences floues ou changeantes**, avec une petite équipe (2 à 12 personnes) et des projets de 3 à 9 mois en itérations de 1 à 3 semaines.
- **4 variables** : coût, temps, qualité, portée.
- **5 valeurs** : communication, simplicité, feedback, respect, courage.
- **YAGNI** : ne rien ajouter avant d'en avoir besoin, car attendre a une valeur (théorie des options).
- Avec des tests et du réusinage, la **courbe du coût des changements s'aplatit**.
- **Pratiques clés** : petites livraisons, programmation en paires, **test écrit avant le code**, intégration fréquente, propriété collective, client disponible.
- **Tests** : tests programmeurs à **100 %** ; tests d'acceptation à un % élevé, **négocié avec le client**. Quand un bug est trouvé, on **écrit un test**.

## TDD

- **Rouge** (écrire un petit test qui échoue) → **Vert** (le faire passer vite, « tout péché permis ») → **Réusiner** (enlever la duplication).
- **Règles** : écrire du code seulement si un test échoue, et éliminer la duplication. But : du **code propre qui fonctionne**.

## Réusinage

- Changer la **structure interne** **sans changer le comportement**. Ajouter une fonctionnalité ou corriger un bug, ce n'est **pas** du réusinage.
- Il faut des **tests qui passent** comme filet de sécurité. On fait **une petite transformation à la fois**, puis on retest.
- Exemples : Extract Method, Rename, Move Method, remplacer un nombre magique par une constante.
