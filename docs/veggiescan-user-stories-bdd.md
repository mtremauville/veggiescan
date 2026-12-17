# VeggieScan : user stories et schéma de base de données

*Scanner un code-barres ou une étiquette pour savoir si un produit est vegan.* Données : Open Food Facts. Stack : Rails 8.1 (API JSON) + React 19 + Tailwind 4, PostgreSQL 18, Redis + Sidekiq, Devise + Google, Pundit, Tesseract (OCR), @zxing/browser (code-barres).

Rôles : **visiteur** (non connecté), **utilisateur** (compte e-mail ou Google), **invité** (compte de démo partagé, droits limités), **admin** (traite les signalements, gère le dictionnaire d'ingrédients).

## Sommaire

1. [User stories](#user-stories)
2. [Schéma de la base de données](#schéma-de-la-base-de-données)
3. [Ordre des branches](#ordre-des-branches)

**41 stories** : 26 Must, 10 Should, 4 Could, 1 Won't.

| Epic | Stories |
|---|---|
| Socle | VS-01, VS-02, VS-03, VS-04, VS-05, VS-06 |
| Authentification | VS-07, VS-08, VS-09, VS-10, VS-11, VS-12 |
| Compte et RGPD | VS-13, VS-14, VS-15, VS-16 |
| Landing page | VS-17 |
| Navigation | VS-18 |
| PWA | VS-19 |
| Accessibilité | VS-20, VS-21 |
| Scanner | VS-22, VS-23, VS-24, VS-25, VS-26 |
| Verdict | VS-27, VS-28, VS-29, VS-30, VS-31 |
| Historique | VS-32, VS-33, VS-34 |
| Favoris | VS-35, VS-36 |
| Alternatives | VS-37 |
| Signalement | VS-38, VS-39, VS-40 |
| Hors périmètre | VS-41 |

# User stories

Format : *En tant que… je veux… afin de…*, critères d'acceptation en Étant donné / Quand / Alors, priorité MoSCoW et branche Git. Chaque story devient une issue GitHub (label `epic:…` + `priority:…`).

## Socle

### VS-01 · Initialiser le projet et la CI

**En tant que** développeur, **je veux** un projet Rails 8.1 + React + Tailwind avec RSpec, Vitest, RuboCop, Brakeman et une CI GitHub Actions **afin de** que chaque Pull Request soit vérifiée automatiquement.

Critères d'acceptation :

- Étant donné une PR vers dev ou main, quand elle est ouverte, alors les jobs lint, security et test se lancent
- Étant donné un test en échec, quand la CI tourne, alors la PR ne peut pas être fusionnée dans main
- Étant donné le dépôt, quand on lit le README, alors on sait installer, lancer et tester l'app

Priorité **Must** · technique · branche `chore/setup`

### VS-02 · Déployer une page blanche sur le VPS

**En tant que** développeur, **je veux** déployer l'app vide avec Kamal sur le VPS Hostinger, en HTTPS sur son sous-domaine **afin de** valider le serveur, le DNS et le certificat avant de coder les fonctionnalités.

Critères d'acceptation :

- Étant donné un merge dans main, quand je lance kamal deploy, alors l'app répond en HTTPS sur son sous-domaine
- Étant donné le déploiement, quand j'ouvre /up, alors la vérification de santé répond 200
- Étant donné un déploiement raté, quand je lance kamal rollback, alors la version précédente revient

Priorité **Must** · technique · branche `chore/deploy`

### VS-03 · Brancher Redis et Sidekiq

**En tant que** développeur, **je veux** des tâches de fond Sidekiq (avec sidekiq-cron) sur Redis, et un tableau de bord /sidekiq réservé aux admins **afin de** que les traitements longs ne bloquent jamais l'interface.

Critères d'acceptation :

- Étant donné un job mis en file, quand Sidekiq tourne, alors il est exécuté et visible dans /sidekiq
- Étant donné un utilisateur non admin, quand il ouvre /sidekiq, alors l'accès est refusé
- Étant donné un job qui échoue, quand il est relancé, alors il réessaie avec un délai croissant

Priorité **Must** · technique · branche `chore/background-jobs`

### VS-04 · Suivre les erreurs et les performances

**En tant que** développeur, **je veux** les erreurs de production remontées (logs structurés + outil de suivi d'erreurs) et une alerte si l'app ne répond plus **afin de** corriger un bug avant qu'un recruteur ne le voie.

Critères d'acceptation :

- Étant donné une exception en production, quand elle survient, alors elle est enregistrée avec son contexte, sans donnée personnelle
- Étant donné l'app hors ligne, quand la sonde échoue, alors je reçois une alerte

Priorité **Should** · technique · branche `chore/monitoring`

### VS-05 · Créer le design system de l'app

**En tant que** développeur, **je veux** les design tokens (couleurs, polices, espacements) et les composants atomiques (atoms, molecules, organisms, templates) issus des maquettes **afin de** que chaque écran soit fidèle aux maquettes au pixel près.

Critères d'acceptation :

- Étant donné les maquettes validées, quand je crée un composant, alors il n'utilise que des tokens (aucune valeur en dur)
- Étant donné un composant, quand je lance Vitest, alors son test passe (rendu, états hover/focus/disabled/erreur)
- Étant donné le thème sombre, quand je contrôle les contrastes, alors ils respectent WCAG AA (4,5:1 pour le texte)

Priorité **Must** · technique · branche `feature/design-system`

### VS-06 · Préparer les données de démo

**En tant que** développeur, **je veux** des seeds réalistes (une cinquantaine de produits Open Food Facts, un historique et des favoris) et un compte de démonstration **afin de** qu'un recruteur voie tout de suite une app vivante.

Critères d'acceptation :

- Étant donné une base vide, quand je lance bin/rails db:seed, alors les données de démo et le compte invité sont créés
- Étant donné les seeds relancées, quand elles s'exécutent, alors elles ne créent pas de doublons

Priorité **Must** · technique · branche `chore/seeds`

## Authentification

### VS-07 · Créer un compte par e-mail

**En tant que** visiteur, **je veux** créer un compte avec mon e-mail et un mot de passe **afin de** utiliser VeggieScan et retrouver mes données.

Critères d'acceptation :

- Étant donné le formulaire d'inscription, quand je saisis un e-mail valide et un mot de passe de 12 caractères ou plus, alors mon compte est créé et je suis connecté
- Étant donné un e-mail déjà utilisé, quand je m'inscris, alors un message clair m'invite à me connecter
- Étant donné un champ invalide, quand je valide, alors l'erreur est affichée sous le champ et annoncée aux lecteurs d'écran
- Étant donné l'inscription, quand je valide, alors je dois avoir accepté les conditions et la politique de confidentialité

Priorité **Must** · branche `feature/auth`

### VS-08 · Se connecter avec Google

**En tant que** visiteur, **je veux** me connecter avec mon compte Google **afin de** ne pas créer un mot de passe de plus.

Critères d'acceptation :

- Étant donné le bouton « Continuer avec Google », quand j'autorise l'accès, alors je suis connecté (compte créé s'il n'existait pas)
- Étant donné un compte e-mail existant avec la même adresse, quand je passe par Google, alors les deux sont rattachés au même utilisateur
- Étant donné un refus sur l'écran Google, quand je reviens, alors un message m'indique que la connexion a été annulée

Priorité **Must** · branche `feature/auth`

### VS-09 · Se connecter et se déconnecter

**En tant que** utilisateur inscrit, **je veux** me connecter avec e-mail et mot de passe, rester connecté si je le souhaite, puis me déconnecter depuis le menu burger **afin de** accéder à mon espace en sécurité.

Critères d'acceptation :

- Étant donné des identifiants valides, quand je me connecte, alors j'arrive sur l'écran principal
- Étant donné des identifiants invalides, quand je me connecte, alors un message générique s'affiche (sans dire lequel est faux)
- Étant donné que je suis connecté, quand je clique sur « Se déconnecter », alors ma session est fermée et je reviens à la landing page

Priorité **Must** · branche `feature/auth`

### VS-10 · Réinitialiser son mot de passe

**En tant que** utilisateur inscrit, **je veux** recevoir un lien pour choisir un nouveau mot de passe **afin de** récupérer mon compte si j'ai oublié mon mot de passe.

Critères d'acceptation :

- Étant donné mon e-mail, quand je demande la réinitialisation, alors je reçois un lien valable 2 heures
- Étant donné un e-mail inconnu, quand je demande la réinitialisation, alors le même message neutre s'affiche (pas de fuite d'information)
- Étant donné le lien utilisé une fois, quand je le réutilise, alors il est refusé

Priorité **Must** · branche `feature/auth`

### VS-11 · Essayer l'app sans compte

**En tant que** recruteur, **je veux** cliquer sur « Essayer sans compte » pour entrer dans une démo déjà remplie **afin de** découvrir l'app en 10 secondes, sans inscription.

Critères d'acceptation :

- Étant donné la landing page, quand je clique sur « Essayer sans compte », alors je suis connecté au compte invité avec des données de démo
- Étant donné le compte invité, quand je tente de modifier le profil, de supprimer le compte ou d'envoyer un signalement, alors l'action est refusée avec un message expliquant comment créer un compte
- Étant donné le compte invité, quand la nuit passe, alors ses données sont réinitialisées par une tâche planifiée
- Étant donné plus de 10 accès invités par minute depuis la même IP, quand j'en demande un de plus, alors je reçois une erreur 429

Priorité **Must** · branche `feature/auth`

### VS-12 · Bloquer les attaques par force brute

**En tant que** responsable de l'app, **je veux** limiter les tentatives sur connexion, inscription, mot de passe oublié et accès invité, et verrouiller un compte après 10 échecs **afin de** protéger les comptes des utilisateurs.

Critères d'acceptation :

- Étant donné 5 tentatives de connexion par minute depuis une IP, quand une 6e arrive, alors elle reçoit une erreur 429 (Rack::Attack)
- Étant donné 10 mots de passe faux, quand je réessaie, alors le compte est verrouillé et un e-mail de déblocage est envoyé

Priorité **Must** · technique · branche `feature/auth`

## Compte et RGPD

### VS-13 · Modifier son profil

**En tant que** utilisateur connecté, **je veux** modifier mon prénom, mon e-mail et mon mot de passe **afin de** garder mes informations à jour.

Critères d'acceptation :

- Étant donné la page Mon compte, quand je change mon e-mail, alors mon mot de passe actuel est demandé
- Étant donné un compte Google sans mot de passe, quand j'ouvre Mon compte, alors je peux définir un mot de passe

Priorité **Should** · branche `feature/account`

### VS-14 · Supprimer son compte et ses données

**En tant que** utilisateur connecté, **je veux** supprimer définitivement mon compte **afin de** exercer mon droit à l'effacement (historique, favoris, photos d'étiquettes).

Critères d'acceptation :

- Étant donné la page Mon compte, quand je clique sur « Supprimer mon compte », alors une modale de confirmation me demande de taper SUPPRIMER
- Étant donné la confirmation, quand je valide, alors mon compte et toutes mes données (fichiers compris) sont supprimés par un job et je suis déconnecté
- Étant donné le compte invité, quand il tente de se supprimer, alors l'action est refusée

Priorité **Must** · branche `feature/account`

### VS-15 · Exporter ses données

**En tant que** utilisateur connecté, **je veux** télécharger toutes mes données dans un fichier JSON **afin de** exercer mon droit à la portabilité.

Critères d'acceptation :

- Étant donné Mon compte, quand je clique sur « Exporter mes données », alors un fichier JSON contenant toutes mes données se télécharge
- Étant donné l'export, quand je l'ouvre, alors il ne contient aucune donnée d'un autre utilisateur

Priorité **Could** · branche `feature/account`

### VS-16 · Lire les mentions légales et la politique de confidentialité

**En tant que** visiteur, **je veux** lire les mentions légales, les conditions d'utilisation et la politique de confidentialité **afin de** savoir ce qui est fait de mes données.

Critères d'acceptation :

- Étant donné le pied de page, quand je clique sur un lien légal, alors la page s'ouvre sans être connecté
- Étant donné la politique de confidentialité, quand je la lis, alors elle liste les données stockées, les services tiers et la durée de conservation

Priorité **Must** · branche `feature/legal`

## Landing page

### VS-17 · Découvrir l'app sur la landing page

**En tant que** visiteur, **je veux** comprendre en un coup d'œil ce que fait VeggieScan (scan, 3 verdicts, alternatives, PWA, FAQ) **afin de** décider de l'essayer.

Critères d'acceptation :

- Étant donné la landing page, quand je l'ouvre sur smartphone, tablette ou ordinateur, alors la mise en page suit les maquettes
- Étant donné le hero, quand je clique sur le CTA principal, alors j'arrive sur l'inscription ; le bouton secondaire lance la démo invitée
- Étant donné la landing page, quand Lighthouse l'analyse, alors les scores Performance, Accessibilité et SEO sont d'au moins 90
- Étant donné un partage sur un réseau social, quand le lien s'affiche, alors l'aperçu montre un titre, une description et une image (Open Graph)

Priorité **Must** · branche `feature/landing`

## Navigation

### VS-18 · Naviguer avec le menu burger

**En tant que** utilisateur connecté, **je veux** ouvrir un menu burger qui donne accès à toutes les sections **afin de** me repérer facilement sur tous les écrans.

Critères d'acceptation :

- Étant donné n'importe quel écran, quand j'ouvre le menu, alors il liste toutes les sections et met en évidence la page courante
- Étant donné le menu ouvert, quand j'appuie sur Échap, alors il se ferme et le focus revient sur le bouton burger
- Étant donné le bouton burger, quand un lecteur d'écran le lit, alors il annonce « Menu » et son état ouvert/fermé (aria-expanded)

Priorité **Must** · branche `feature/navigation`

## PWA

### VS-19 · Installer l'app sur son téléphone

**En tant que** utilisateur, **je veux** installer VeggieScan sur l'écran d'accueil comme une app native **afin de** l'ouvrir en un geste.

Critères d'acceptation :

- Étant donné un navigateur compatible, quand je visite l'app, alors elle est installable (manifest, icônes, service worker)
- Étant donné l'app installée, quand je l'ouvre, alors elle s'affiche en plein écran avec son icône et son écran de démarrage
- Étant donné une perte de réseau, quand je navigue, alors une page hors ligne aux couleurs de l'app s'affiche

Priorité **Should** · branche `feature/pwa`

## Accessibilité

### VS-20 · Utiliser l'app au clavier et au lecteur d'écran

**En tant que** utilisateur en situation de handicap, **je veux** utiliser toute l'app au clavier et avec un lecteur d'écran **afin de** avoir le même service que tout le monde (WCAG 2.1 AA).

Critères d'acceptation :

- Étant donné n'importe quel écran, quand je navigue avec Tab, alors le focus est toujours visible et suit un ordre logique
- Étant donné une modale, quand elle s'ouvre, alors le focus y est piégé et revient au déclencheur à la fermeture
- Étant donné les notifications (toasts), quand elles apparaissent, alors elles sont annoncées (aria-live) et restent au moins 5 secondes
- Étant donné les tests système, quand ils tournent, alors axe-core ne trouve aucune violation sérieuse

Priorité **Must** · branche `feature/polish-deploy`

### VS-21 · Avoir des états vides et des erreurs clairs

**En tant que** utilisateur, **je veux** voir un message utile quand une liste est vide, qu'une page n'existe pas ou qu'un service externe ne répond pas **afin de** savoir quoi faire ensuite.

Critères d'acceptation :

- Étant donné une liste vide, quand je l'ouvre, alors un état vide illustré propose l'action suivante
- Étant donné une URL inconnue, quand je l'ouvre, alors une page 404 aux couleurs de l'app propose de revenir à l'accueil
- Étant donné une API externe en panne, quand je fais une action qui en dépend, alors un message non technique s'affiche et l'erreur est journalisée

Priorité **Must** · branche `feature/polish-deploy`

## Scanner

### VS-22 · Scanner un code-barres avec la caméra

**En tant que** utilisateur, **je veux** viser le code-barres d'un produit avec la caméra de mon téléphone **afin de** savoir en 2 secondes s'il est vegan.

Critères d'acceptation :

- Étant donné l'écran Scanner, quand j'autorise la caméra, alors l'aperçu s'affiche avec un cadre de visée
- Étant donné un code EAN-13, EAN-8 ou UPC lisible, quand il est détecté, alors le téléphone vibre et la fiche verdict s'ouvre
- Étant donné un refus d'accès à la caméra, quand j'ouvre Scanner, alors un message explique comment l'autoriser et propose la saisie manuelle
- Étant donné un produit déjà en base, quand je le scanne, alors le verdict s'affiche en moins de 1 seconde (pas d'appel à Open Food Facts)

Priorité **Must** · branche `feature/barcode-scan`

### VS-23 · Saisir un code-barres à la main

**En tant que** utilisateur, **je veux** taper les chiffres du code-barres **afin de** vérifier un produit quand la caméra ne lit pas le code ou sur ordinateur.

Critères d'acceptation :

- Étant donné le champ de saisie, quand je tape 8 ou 13 chiffres avec une clé de contrôle valide, alors la recherche se lance
- Étant donné une clé de contrôle invalide, quand je valide, alors l'erreur « Code-barres invalide » s'affiche sous le champ
- Étant donné l'ordinateur, quand j'ouvre Scanner, alors la saisie manuelle est proposée en premier avec la webcam en option

Priorité **Must** · branche `feature/barcode-scan`

### VS-24 · Photographier la liste d'ingrédients (OCR)

**En tant que** utilisateur, **je veux** prendre en photo la liste d'ingrédients d'un produit **afin de** avoir un verdict même si le produit n'est pas dans Open Food Facts.

Critères d'acceptation :

- Étant donné l'onglet Étiquette, quand je prends une photo, alors le texte est extrait en français par Tesseract dans un job Sidekiq
- Étant donné le texte extrait, quand l'OCR se termine, alors un écran me laisse vérifier et corriger le texte avant l'analyse
- Étant donné une photo floue (texte illisible), quand l'OCR échoue, alors on me conseille de reprendre la photo plus près et mieux éclairée
- Étant donné une photo de plus de 10 Mo ou un format autre que JPEG, PNG, WebP ou HEIC, quand je l'envoie, alors elle est refusée avec un message clair

Priorité **Must** · branche `feature/label-ocr`

### VS-25 · Importer une photo d'étiquette sur ordinateur

**En tant que** utilisateur sur ordinateur, **je veux** glisser-déposer ou choisir une photo d'étiquette **afin de** analyser un produit sans téléphone.

Critères d'acceptation :

- Étant donné la zone de dépôt, quand j'y glisse une image, alors elle est envoyée et suit le même parcours que la photo (vérification du texte puis verdict)
- Étant donné la zone de dépôt, quand je l'utilise au clavier, alors Entrée ouvre le sélecteur de fichier

Priorité **Should** · branche `feature/label-ocr`

### VS-26 · Coller une liste d'ingrédients

**En tant que** utilisateur, **je veux** coller ou taper une liste d'ingrédients **afin de** vérifier une recette ou un produit vu en ligne.

Critères d'acceptation :

- Étant donné le champ texte, quand je colle une liste et valide, alors le verdict et les ingrédients surlignés s'affichent
- Étant donné un texte vide ou de plus de 5 000 caractères, quand je valide, alors une erreur s'affiche sous le champ

Priorité **Should** · branche `feature/label-ocr`

## Verdict

### VS-27 · Voir le verdict vegan, non vegan ou incertain

**En tant que** utilisateur, **je veux** voir un verdict clair en haut de la fiche produit (pastille + icône + mot) **afin de** décider vite en magasin.

Critères d'acceptation :

- Étant donné un produit analysé, quand la fiche s'ouvre, alors je vois son nom, sa marque, sa photo et un verdict VEGAN (vert), NON VEGAN (rouge) ou INCERTAIN (orange)
- Étant donné le verdict, quand un lecteur d'écran le lit, alors il annonce le mot et pas seulement la couleur
- Étant donné un produit labellisé vegan dans Open Food Facts mais avec un ingrédient animal détecté, quand la fiche s'ouvre, alors le verdict est INCERTAIN avec l'explication

Priorité **Must** · branche `feature/verdict`

### VS-28 · Comprendre le verdict grâce aux ingrédients surlignés

**En tant que** utilisateur, **je veux** voir la liste des ingrédients avec les ingrédients d'origine animale surlignés et les incertains soulignés **afin de** comprendre pourquoi le produit n'est pas vegan.

Critères d'acceptation :

- Étant donné la fiche, quand je lis les ingrédients, alors chaque ingrédient animal est surligné et chaque ingrédient incertain (ex. E471, arômes) est souligné
- Étant donné un ingrédient surligné, quand je le touche, alors une bulle explique son origine (ex. « E120 : colorant issu de cochenilles »)
- Étant donné une liste d'ingrédients absente, quand la fiche s'ouvre, alors le verdict est INCERTAIN et on me propose de photographier l'étiquette

Priorité **Must** · branche `feature/verdict`

### VS-29 · Gérer un produit introuvable

**En tant que** utilisateur, **je veux** être guidé quand le code-barres n'existe pas dans Open Food Facts **afin de** obtenir quand même une réponse.

Critères d'acceptation :

- Étant donné un code inconnu, quand la recherche se termine, alors un état vide propose « Photographier l'étiquette » ou « Saisir les ingrédients »
- Étant donné l'analyse OCR réussie d'un produit inconnu, quand j'enregistre, alors le produit est créé en base avec la source « OCR utilisateur »

Priorité **Must** · branche `feature/verdict`

### VS-30 · Récupérer les produits depuis Open Food Facts

**En tant que** développeur, **je veux** un client Open Food Facts (Faraday) avec cache Redis, User-Agent identifié et gestion des erreurs **afin de** avoir des données fiables sans dépasser les limites de l'API.

Critères d'acceptation :

- Étant donné un code-barres absent de la base, quand il est demandé, alors le produit est récupéré, enregistré et analysé
- Étant donné un produit synchronisé il y a plus de 30 jours, quand il est consulté, alors un job le met à jour en arrière-plan
- Étant donné une API en erreur ou trop lente (plus de 5 s), quand je scanne, alors un message propose de réessayer ; les specs utilisent des cassettes VCR

Priorité **Must** · technique · branche `feature/open-food-facts`

### VS-31 · Analyser les ingrédients avec un dictionnaire

**En tant que** développeur, **je veux** un service Vegan::IngredientAnalyzer qui découpe la liste, normalise chaque ingrédient (accents, pourcentages, E-numbers) et le compare au dictionnaire **afin de** donner un verdict explicable et testé.

Critères d'acceptation :

- Étant donné « sucre, lait écrémé en poudre, E322 », quand l'analyse tourne, alors « lait écrémé en poudre » est non vegan et le verdict est NON VEGAN
- Étant donné uniquement des ingrédients végétaux connus, quand l'analyse tourne, alors le verdict est VEGAN
- Étant donné au moins un ingrédient inconnu ou ambigu et aucun animal, quand l'analyse tourne, alors le verdict est INCERTAIN
- Étant donné le dictionnaire de départ, quand les seeds tournent, alors il contient au moins 300 ingrédients et additifs avec leurs synonymes

Priorité **Must** · technique · branche `feature/verdict`

## Historique

### VS-32 · Retrouver ses scans dans l'historique

**En tant que** utilisateur, **je veux** voir la liste de mes scans, du plus récent au plus ancien, avec leur verdict **afin de** retrouver un produit déjà vérifié.

Critères d'acceptation :

- Étant donné des scans, quand j'ouvre Historique, alors je vois photo, nom, marque, verdict et date, 20 par page avec chargement au défilement
- Étant donné un élément, quand je le touche, alors la fiche verdict s'ouvre
- Étant donné aucun scan, quand j'ouvre Historique, alors un état vide propose de scanner un premier produit
- Étant donné un autre utilisateur, quand il appelle l'API de mon historique, alors il ne voit que ses propres scans (policy_scope)

Priorité **Must** · branche `feature/history`

### VS-33 · Filtrer et rechercher dans l'historique

**En tant que** utilisateur, **je veux** filtrer mon historique par verdict et rechercher par nom ou marque **afin de** retrouver vite un produit précis.

Critères d'acceptation :

- Étant donné le filtre « Non vegan », quand je l'active, alors seuls les scans non vegan s'affichent
- Étant donné la recherche « choco », quand je tape, alors la liste se met à jour après 300 ms sans recharger la page

Priorité **Could** · branche `feature/history`

### VS-34 · Supprimer des éléments de l'historique

**En tant que** utilisateur, **je veux** supprimer un scan ou vider tout mon historique **afin de** garder un historique propre.

Critères d'acceptation :

- Étant donné un scan, quand je le supprime, alors il disparaît et un toast « Annuler » apparaît pendant 5 secondes
- Étant donné « Vider l'historique », quand je confirme dans la modale, alors tous mes scans sont supprimés

Priorité **Should** · branche `feature/history`

## Favoris

### VS-35 · Mettre un produit en favori

**En tant que** utilisateur, **je veux** ajouter ou retirer un produit de mes favoris depuis la fiche **afin de** retrouver mes produits habituels.

Critères d'acceptation :

- Étant donné une fiche, quand je touche le cœur, alors le produit est ajouté (ou retiré) et l'icône change d'état (aria-pressed)
- Étant donné un produit déjà en favori, quand je l'ajoute une 2e fois, alors aucun doublon n'est créé (index unique)

Priorité **Should** · branche `feature/favorites`

### VS-36 · Consulter ses favoris

**En tant que** utilisateur, **je veux** voir la liste de mes favoris avec leur verdict à jour **afin de** savoir si un produit habituel a changé de recette.

Critères d'acceptation :

- Étant donné mes favoris, quand j'ouvre la page, alors je vois chaque produit avec son verdict actuel
- Étant donné un favori dont le verdict a changé depuis l'ajout, quand j'ouvre la page, alors un badge « Recette modifiée » s'affiche

Priorité **Should** · branche `feature/favorites`

## Alternatives

### VS-37 · Découvrir des alternatives vegan

**En tant que** utilisateur, **je veux** voir des produits vegan de la même catégorie sous un verdict non vegan ou incertain **afin de** trouver quoi acheter à la place.

Critères d'acceptation :

- Étant donné un produit non vegan d'une catégorie connue, quand la fiche s'ouvre, alors jusqu'à 6 alternatives vegan de la même catégorie s'affichent en carrousel
- Étant donné aucune alternative trouvée, quand la fiche s'ouvre, alors la section est masquée
- Étant donné une alternative, quand je la touche, alors sa fiche verdict s'ouvre

Priorité **Should** · branche `feature/alternatives`

## Signalement

### VS-38 · Signaler une erreur sur un produit

**En tant que** utilisateur, **je veux** signaler un verdict faux, des ingrédients faux ou un produit introuvable **afin de** améliorer la fiabilité de l'app.

Critères d'acceptation :

- Étant donné une fiche, quand je clique sur « Signaler une erreur », alors une modale me fait choisir un motif et ajouter un commentaire (500 caractères max)
- Étant donné l'envoi, quand il réussit, alors un toast confirme et le signalement est enregistré « en attente »
- Étant donné 5 signalements dans l'heure, quand j'en envoie un 6e, alors il est refusé (limitation)

Priorité **Should** · branche `feature/reports`

### VS-39 · Traiter les signalements

**En tant que** admin, **je veux** voir les signalements en attente, corriger le produit ou l'ingrédient, puis marquer le signalement comme traité **afin de** garder des données justes.

Critères d'acceptation :

- Étant donné l'espace admin, quand je l'ouvre, alors je vois les signalements en attente, les plus anciens d'abord
- Étant donné un signalement, quand je le marque « traité », alors la date et l'admin sont enregistrés
- Étant donné un utilisateur non admin, quand il ouvre l'espace admin, alors l'accès est refusé (Pundit)

Priorité **Could** · branche `feature/admin`

### VS-40 · Gérer le dictionnaire d'ingrédients

**En tant que** admin, **je veux** ajouter ou corriger un ingrédient, ses synonymes et son statut vegan **afin de** améliorer l'analyse sans redéployer.

Critères d'acceptation :

- Étant donné un ingrédient modifié, quand j'enregistre, alors les produits qui le contiennent sont réanalysés par un job
- Étant donné un nom déjà existant, quand j'enregistre, alors l'erreur « déjà présent » s'affiche

Priorité **Could** · branche `feature/admin`

## Hors périmètre

### VS-41 · Comparer les prix et la nutrition

**En tant que** utilisateur, **je veux** comparer prix et Nutri-Score des alternatives **afin de** choisir le meilleur produit.

Critères d'acceptation :

- Hors périmètre de la V1 : noté pour montrer les choix de cadrage

Priorité **Won't** · branche `—`

# Schéma de la base de données

PostgreSQL 18. Conventions : tables au pluriel en snake_case, clé primaire `id bigint`, clés étrangères `<modèle>_id` indexées avec `foreign_key: true`, `created_at` / `updated_at` partout, les enums Rails sont stockés en `integer`.

## Diagramme ERD

```mermaid
erDiagram
    USERS ||--o{ SCANS : "fait"
    USERS ||--o{ FAVORITES : "ajoute"
    USERS ||--o{ REPORTS : "signale"
    USERS ||--o{ REPORTS : "traite (admin)"
    CATEGORIES ||--o{ CATEGORIES : "parent"
    CATEGORIES ||--o{ PRODUCTS : "classe"
    PRODUCTS ||--o{ PRODUCT_INGREDIENTS : "contient"
    INGREDIENTS ||--o{ PRODUCT_INGREDIENTS : "apparaît dans"
    PRODUCTS ||--o{ SCANS : "est scanné"
    PRODUCTS ||--o{ FAVORITES : "est favori"
    PRODUCTS ||--o{ REPORTS : "est signalé"

    USERS {
        bigint id PK
        string email "unique, not null"
        string encrypted_password "not null"
        string first_name
        string provider "omniauth (google_oauth2)"
        string uid "unique avec provider"
        integer role "enum user/admin, défaut user"
        boolean guest "défaut false"
        string reset_password_token "unique"
        datetime reset_password_sent_at
        datetime remember_created_at
        integer failed_attempts "lockable, défaut 0"
        string unlock_token "unique"
        datetime locked_at
        datetime terms_accepted_at "not null"
        datetime created_at
        datetime updated_at
    }
    CATEGORIES {
        bigint id PK
        string off_tag "unique, not null (ex. en:dark-chocolates)"
        string name "not null"
        bigint parent_id FK "categories, nullable"
        datetime created_at
        datetime updated_at
    }
    PRODUCTS {
        bigint id PK
        string barcode "unique, not null (EAN-8/13, UPC)"
        string name
        string brand
        string image_url
        bigint category_id FK "nullable"
        text ingredients_text
        integer vegan_status "enum unknown/vegan/non_vegan/uncertain"
        integer source "enum open_food_facts/user_ocr/manual"
        jsonb off_payload "réponse brute OFF"
        datetime off_synced_at
        datetime analyzed_at
        datetime created_at
        datetime updated_at
    }
    INGREDIENTS {
        bigint id PK
        string name "unique, not null (normalisé)"
        string display_name "not null"
        string e_number "unique si présent (ex. E120)"
        string aliases "array, index GIN"
        integer vegan_status "enum vegan/non_vegan/uncertain"
        text explanation
        datetime created_at
        datetime updated_at
    }
    PRODUCT_INGREDIENTS {
        bigint id PK
        bigint product_id FK "not null"
        bigint ingredient_id FK "nullable si inconnu"
        string raw_text "not null"
        integer position "not null"
        integer vegan_status "enum vegan/non_vegan/uncertain/unknown"
        datetime created_at
        datetime updated_at
    }
    SCANS {
        bigint id PK
        bigint user_id FK "not null"
        bigint product_id FK "nullable (texte collé)"
        integer source "enum camera_barcode/manual_barcode/label_photo/label_upload/ingredients_text"
        string barcode_input
        text ocr_text
        integer verdict "enum vegan/non_vegan/uncertain"
        jsonb analysis "surlignages (début, fin, statut)"
        datetime created_at
        datetime updated_at
    }
    FAVORITES {
        bigint id PK
        bigint user_id FK "not null"
        bigint product_id FK "not null"
        integer vegan_status_at_add "pour le badge Recette modifiée"
        datetime created_at
        datetime updated_at
    }
    REPORTS {
        bigint id PK
        bigint user_id FK "not null"
        bigint product_id FK "not null"
        integer reason "enum wrong_verdict/wrong_ingredients/missing_product/other"
        text comment "500 caractères max"
        integer status "enum pending/resolved/rejected"
        bigint reviewed_by_id FK "users, nullable"
        datetime reviewed_at
        datetime created_at
        datetime updated_at
    }
```

## Tables, clés et index

| Table | Clé primaire | Clés étrangères (`on_delete`) | Index | Contraintes et validations |
|---|---|---|---|---|
| `users` | `id` | | `email` (unique), `[provider, uid]` (unique), `reset_password_token` (unique), `unlock_token` (unique) | Devise (`database_authenticatable`, `registerable`, `recoverable`, `rememberable`, `validatable`, `lockable`, `omniauthable`). `has_many :scans, :favorites, :reports, dependent: :destroy` |
| `categories` | `id` | `parent_id` → `categories` (nullify) | `off_tag` (unique), `parent_id` | `off_tag`, `name` présents |
| `products` | `id` | `category_id` → `categories` (nullify) | `barcode` (unique), `category_id`, `[category_id, vegan_status]` (alternatives), `name` (trigram, `pg_trgm`) | `barcode` : 8, 12 ou 13 chiffres + clé de contrôle. `has_many :product_ingredients, dependent: :destroy` ; scans/favoris/signalements : `dependent: :restrict_with_error` |
| `ingredients` | `id` | | `name` (unique), `e_number` (unique partiel `WHERE e_number IS NOT NULL`), `aliases` (GIN) | `name` normalisé (minuscules, sans accents) |
| `product_ingredients` | `id` | `product_id` → `products` (cascade), `ingredient_id` → `ingredients` (nullify) | `[product_id, position]` (unique), `ingredient_id` | `raw_text`, `position` présents |
| `scans` | `id` | `user_id` → `users` (cascade), `product_id` → `products` (nullify) | `[user_id, created_at]`, `product_id` | `has_one_attached :label_photo` (JPEG/PNG/WebP/HEIC, 10 Mo max) |
| `favorites` | `id` | `user_id` → `users` (cascade), `product_id` → `products` (cascade) | `[user_id, product_id]` (unique), `product_id` | `validates :product_id, uniqueness: { scope: :user_id }` |
| `reports` | `id` | `user_id` → `users` (cascade), `product_id` → `products` (cascade), `reviewed_by_id` → `users` (nullify) | `[status, created_at]`, `user_id`, `product_id`, `reviewed_by_id` | `reason` présent, `comment` 500 caractères max |

**À savoir**

- **Active Storage** ajoute ses 3 tables (`active_storage_blobs`, `active_storage_attachments`, `active_storage_variant_records`) pour les photos d'étiquettes. Elles sont créées par `bin/rails active_storage:install`.
- **Extensions PostgreSQL** : `pg_trgm` pour la recherche par nom/marque dans l'historique.
- **Alternatives** : pas de table dédiée, un query object `Products::VeganAlternativesQuery` lit `products` (même `category_id`, `vegan_status = vegan`) grâce à l'index composé.
- **Compte invité** : un seul utilisateur `guest: true` créé par les seeds ; ses scans et favoris sont remis à zéro chaque nuit par un job sidekiq-cron.
- **Différence avec le guide** : le guide (section 4.4) propose une version simplifiée (`products`, `scans`, `favorites`, `reports`). Ce schéma ajoute `categories`, `ingredients` et `product_ingredients`, nécessaires pour les surlignages et les alternatives.

# Ordre des branches

Chaque branche part de `dev` et y revient par Pull Request avec CI verte. Ordre conseillé :

1. `chore/setup` : socle, CI, RSpec, Vitest (VS-01)
2. `chore/deploy` : page blanche en production (VS-02)
3. `chore/background-jobs` : Redis + Sidekiq (VS-03)
4. `feature/design-system` : tokens + composants atomiques (VS-05)
5. `feature/auth` : inscription, Google, connexion, mot de passe, invité, Rack::Attack (VS-07, VS-08, VS-09, VS-10, VS-11, VS-12)
6. `chore/seeds` : données de démo (VS-06)
7. `feature/navigation` : menu burger (VS-18)
8. `feature/open-food-facts` : client OFF + cache (VS-30)
9. `feature/verdict` : analyseur, fiche verdict, produit introuvable (VS-27, VS-28, VS-29, VS-31)
10. `feature/barcode-scan` : caméra + saisie manuelle (VS-22, VS-23)
11. `feature/label-ocr` : photo, import, texte collé (VS-24, VS-25, VS-26)
12. `feature/history` : historique (VS-32, VS-33, VS-34)
13. `feature/favorites` : favoris (VS-35, VS-36)
14. `feature/alternatives` : alternatives vegan (VS-37)
15. `feature/reports` : signalements (VS-38)
16. `feature/account` : profil, suppression, export (VS-13, VS-14, VS-15)
17. `feature/legal` : pages légales (VS-16)
18. `feature/landing` : landing page (VS-17)
19. `feature/pwa` : installation + hors ligne (VS-19)
20. `feature/admin` : signalements et dictionnaire (VS-39, VS-40)
21. `chore/monitoring` : suivi des erreurs (VS-04)
22. `feature/polish-deploy` : accessibilité, états vides, README final, mise en ligne (VS-20, VS-21)
