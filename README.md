# LOG240 — Final Examen Study

Préparation à l'examen final de LOG240 (Tests et maintenance), cours 08 et plus.

## Démarrer

```
git clone https://github.com/ChemsEddineRebouh/log240-final-examen-study.git
```

Puis ouvre **`index.html`** (double-clic) : ça redirige vers l'interface de QCM.
Aucune installation requise. Les liens « PDF » ouvrent les notes de cours incluses dans le dépôt.

## Contenu

| Dossier / fichier | Rôle |
|---|---|
| `cours08.pdf` … `cours12-2.pdf` | Notes de cours (matière du final) |
| `matiereIntra/` | Notes de l'intra (pas au final) |
| `qcm/quiz.html` | Interface : QCM, fiches express, résumés détaillés, exercices types |
| `qcm/qcm-*.md` | QCM en Markdown (utilisables avec Gemini) |
| `qcm/resumes/` | Fiches express (`*.court.md`) et résumés détaillés |

## Modifier les questions

Après avoir édité un `qcm-*.md` ou un résumé, régénère l'interface (Node.js requis) :

```
cd qcm
node build-quiz.mjs
```
