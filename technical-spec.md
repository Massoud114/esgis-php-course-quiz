Spécification technique — Application de quiz pédagogique PHP

1. Objectif du projet

Développer une application web frontend de présentation de quiz pédagogique destinée à être projetée en salle de cours.

L’application servira à animer une séance de révision interactive autour du PHP, MySQL et du développement web débutant.

Le fonctionnement est entièrement local dans le navigateur :

* aucun backend
* aucune authentification
* aucun stockage distant
* aucune connexion internet nécessaire

Les questions seront chargées depuis un fichier JSON externe modifiable manuellement.

⸻

2. Stack technique

Frontend

* React
* Vite
* TailwindCSS

Librairies recommandées

Animations

* Framer Motion

Syntax highlighting

* react-syntax-highlighter

Thème recommandé :

* prism / github style

Icônes

* lucide-react

⸻

3. Objectifs UX/UI

Style visuel

* Design moderne universitaire
* Mode clair uniquement
* Optimisé vidéoprojecteur
* Sans gradients
* Très forte lisibilité

Palette recommandée

* Fond principal : gris très clair
* Cartes : blanc
* Accent principal : bleu
* Bonne réponse : vert
* Mauvaise réponse : rouge léger
* Texte : gris foncé

⸻

4. Fonctionnalités principales

4.1 Chargement des questions

Les questions sont chargées depuis :

/public/questions.json

Chargement au démarrage de l’application.

⸻

4.2 Types de questions supportés

Type qcm

Question classique à choix multiples.

⸻

Type code

Question contenant :

* un bloc de code
* une question liée au code

Support :

* coloration syntaxique
* indentation conservée

⸻

Type true_false

Question vrai/faux.

⸻

5. Flux utilisateur

Écran question

Affichage :

* numéro de question
* progression
* nombre restant
* question
* réponses sous forme de cartes

Le professeur anime le débat avant révélation.

⸻

Révélation de réponse

Après action :

* bonne réponse mise en évidence
* mauvaises réponses restent visibles
* affichage :
    * explication
    * notion clé

⸻

Navigation

Boutons

* précédent
* suivant
* révéler

Clavier

Touche	Action
→	question suivante
←	question précédente
espace	révéler réponse
R	masquer/réinitialiser révélation

⸻

6. Composants React recommandés

App

Gestion globale.

⸻

QuizContainer

Charge les données JSON.

⸻

QuestionCard

Affichage principal d’une question.

⸻

AnswerGrid

Liste des réponses.

⸻

AnswerCard

Carte de réponse individuelle.

⸻

CodeBlock

Affichage des extraits de code.

⸻

ProgressBar

Barre de progression.

⸻

RevealPanel

Affichage :

* correction
* explication
* notion clé

⸻

FinalReview

Mode correction finale.

⸻

7. Structure des dossiers

src/
 ├── components/
 │    ├── QuestionCard.jsx
 │    ├── AnswerCard.jsx
 │    ├── CodeBlock.jsx
 │    ├── ProgressBar.jsx
 │    ├── RevealPanel.jsx
 │    └── FinalReview.jsx
 │
 ├── data/
 │
 ├── hooks/
 │
 ├── pages/
 │
 ├── styles/
 │
 ├── utils/
 │
 ├── App.jsx
 └── main.jsx

⸻

8. Structure JSON officielle

Exemple complet

{
  "title": "Quiz PHP Révision Finale",
  "questions": [
    {
      "id": 1,
      "type": "qcm",
      "question": "Quelle fonction démarre une session PHP ?",
      "choices": [
        "start_session()",
        "session_start()",
        "session_begin()",
        "open_session()"
      ],
      "correctAnswer": 1,
      "explanation": "session_start() initialise ou reprend une session existante.",
      "keyTakeaway": "Les sessions nécessitent session_start() avant toute sortie HTML."
    }
  ]
}

⸻

9. Structure d’une question CODE

{
  "id": 2,
  "type": "code",
  "question": "Que va afficher ce code ?",
  "codeLanguage": "php",
  "code": "<?php\n$nom = 'Ali';\necho $nom;\n?>",
  "choices": [
    "Ali",
    "$nom",
    "Erreur",
    "Rien"
  ],
  "correctAnswer": 0,
  "explanation": "La variable est affichée avec echo.",
  "keyTakeaway": "echo permet d'afficher une variable PHP."
}

⸻

10. Structure TRUE/FALSE

{
  "id": 3,
  "type": "true_false",
  "question": "Un cookie est stocké côté serveur.",
  "choices": [
    "Vrai",
    "Faux"
  ],
  "correctAnswer": 1,
  "explanation": "Les cookies sont stockés dans le navigateur.",
  "keyTakeaway": "Les sessions sont côté serveur, les cookies côté client."
}

⸻

11. Animations

Animations courtes et discrètes.

Recommandations

* fade-in
* slide léger
* transition entre questions

Éviter :

* zoom agressif
* rotations
* animations gaming

⸻

12. Responsive

Optimisé principalement pour :

* ordinateur portable
* vidéoprojecteur

Support mobile non prioritaire.

⸻

13. Écran de correction finale

Afficher :

* numéro
* question
* bonne réponse
* notion clé

Format compact pour :

* capture d’écran
* partage aux étudiants

⸻

14. Contraintes importantes

Aucune dépendance réseau

L’application doit fonctionner :

* hors ligne
* localement

⸻

JSON facilement modifiable

Le professeur doit pouvoir :

* ajouter des questions
* modifier les réponses
* sans toucher au code React

⸻

Lisibilité maximale

Tout doit rester lisible :

* à distance
* au vidéoprojecteur
* dans une salle lumineuse.
