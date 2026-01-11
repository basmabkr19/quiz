Jeu de Quiz Interactif - Documentation du Projet

1. Présentation :

Ce projet est un Jeu de Quiz Interactif développé en technologies web standards (HTML, CSS, JavaScript). Conçu comme un outil pédagogique ludique, il permet aux étudiants de tester leurs connaissances sur diverses thématiques de manière dynamique et engageante.
Le jeu se distingue par son système de modes de réponse qui récompense la prise de risque, encourageant les étudiants à pousser leur maîtrise des sujets. Une interface d'administration simple permet au personnel enseignant de gérer facilement le contenu des quiz.

2. Objectifs Pédagogiques :

Ce outil peut être utilisé pour :
Auto-évaluation des étudiants : Permettre aux étudiants de réviser et de valider leurs acquis de manière autonome.
Révisions interactives : Transformer les sessions de révisions en activités plus stimulantes qu'un simple questionnaire papier.
Évaluation formative : Fournir un retour immédiat aux étudiants sur leurs niveaux de connaissance.
Création de contenu pédagogique : Offrir aux enseignants une plateforme légère pour créer et distribuer des quiz personnalisés.

3. Fonctionnalités Clés :

L'application est divisée en deux interfaces principales :
Pour l'Étudiant (Joueur)
Choix de Thématique : Sélection d'un sujet spécifique ou "Culture Générale" pour un mélange aléatoire.
Modes de Réponse Risqués : Pour chaque question, le joueur choisit son mode de réponse, influençant le nombre de points gagnés :
Cash (30 points) : Réponse directe écrite, sans aucune aide. Risque maximal, gain maximal.
Carré (20 points) : Quatre propositions de réponse.
Double (10 points) : Deux propositions de réponse.
Score en Temps Réel : Le score est mis à jour après chaque question.
Sauvegarde du Meilleur Score : Le meilleur score est conservé localement pour encourager la progression.
Message de Nouveau Record : Une notification spéciale s'affiche lorsque le joueur bat son propre record.
Pour l'Administrateur (Enseignant / Personnel)
Gestion Simplifiée des Questions : Une interface dédiée pour gérer l'ensemble des questions.
Ajout de Questions : Formulaire simple pour ajouter de nouvelles questions avec leur thématique, la bonne réponse et trois réponses incorrectes.
Suppression de Questions : Possibilité de supprimer facilement une question obsolète ou erronée.
Persistance des Données : Toutes les questions ajoutées sont sauvegardées directement dans le navigateur, aucune installation de base de données n'est requise.

4. Technologies Utilisées :

Ce projet a été développé avec des technologies web modernes et légères, ne nécessitant aucune installation complexe :
HTML5 : Pour la structure de l'interface.
CSS3 : Pour un design responsive et une expérience utilisateur agréable.
JavaScript (Vanilla JS) : Pour toute la logique du jeu, de l'interaction et de la gestion des données.
LocalStorage : Pour la sauvegarde des questions et des scores directement dans le navigateur de l'utilisateur.

5. Comment Tester le Projet :

Aucune installation n'est nécessaire. Le projet fonctionne directement dans un navigateur web moderne (Chrome, Firefox, Safari, Edge).
Étapes d'Installation et de Lancement
Télécharger les fichiers : Assurez-vous de posséder les trois fichiers du projet :
index.html
style.css
script.js
Placer les fichiers dans un même dossier : Créez un nouveau dossier sur votre ordinateur et placez-y les trois fichiers. Il est impératif qu'ils se trouvent dans le même répertoire pour que l'application fonctionne correctement.
Ouvrir le fichier principal :
Naviguez jusqu'au dossier que vous venez de créer.
Faites un clic droit sur le fichier index.html.
Sélectionnez "Ouvrir avec" et choisissez votre navigateur web préféré (ex: Google Chrome, Mozilla Firefox).
L'application se lancera immédiatement dans votre navigateur.
Guide de Test Rapide
Une fois l'application lancée, voici les étapes pour en tester les fonctionnalités principales :

Test en tant que Joueur :
Cliquez sur "Commencer le jeu".
Choisissez une thématique (par exemple, "Histoire").
À la première question, sélectionnez un mode de réponse (ex: "Carré").
Cliquez sur une des propositions.
Observez le feedback (correct/incorrect) et la mise à jour du score.
Continuez jusqu'à la fin de la partie pour voir votre score final.
Test en tant qu'Administrateur :
Depuis l'écran d'accueil, cliquez sur "Panneau d'administration".
Remplissez le formulaire "Ajouter une question" avec une nouvelle question, un thème, une bonne réponse et trois mauvaises.
Cliquez sur "Ajouter la question". Votre nouvelle question devrait apparaître dans la liste en dessous.
Retournez au menu principal et lancez une nouvelle partie. Vous devriez pouvoir voir et répondre à la question que vous venez d'ajouter.

6. Pistes d'Amélioration :

Ce projet constitue une base solide et peut être enrichi avec de nombreuses fonctionnalités, telles que :
Gestion multijoueur : Permettre à plusieurs étudiants de jouer en temps réel.
Timer par question : Ajouter un décompte pour augmenter la difficulté.
Modification des questions : Permettre à l'administrateur de modifier une question existante.
Système de comptes : Pour que chaque étudiant ait son profil et son historique de scores.
Hébergement en ligne : Pour rendre le quiz accessible à tous les étudiants de l'université via une simple URL.