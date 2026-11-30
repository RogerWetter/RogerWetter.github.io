(() => {
  const STORAGE_KEY = 'rw.language';
  const SUPPORTED_LANGUAGES = ['en', 'de', 'fr', 'it', 'rm'];

  const translations = {
    en: {
      'common.privacyNotice': 'Privacy Notice',
      'common.language': 'Language',
      'common.skipToContent': 'Skip to main content',
      'common.themeToggle': 'Toggle dark mode',
      'common.language.en': 'English',
      'common.language.de': 'Deutsch',
      'common.language.fr': 'Français',
      'common.language.it': 'Italiano',
      'common.language.rm': 'Rumantsch',
      'nav.connect4': 'Connect 4',
      'nav.drawboard': 'Drawboard',
      'nav.gallery': 'Gallery',
      'nav.gameOfLife': 'Game of Life',
      'home.explore': 'Explore Roger Wetter!',
      'gallery.empty': 'No images available.',
      'gallery.image.one': 'image',
      'gallery.image.many': 'images',
      'gallery.loaded': '{count} {word} loaded.',
      'gallery.loadedOwn': '{count} {word} loaded ({own} created by you).',
      'gallery.badge.drawboard': 'Drawboard',
      'gallery.badge.public': 'Public',
      'gallery.error': 'Could not load images (HTTP {status}).',
      'fitness.title': 'Welcome to the Fitness App!',
      'fitness.p1': 'The Fitness App is the result of my bachelor thesis at ZHAW. It was developed to help you achieve your fitness goals, whether it is muscle building, weight loss, or general fitness.',
      'fitness.p2': 'With our app, you can create individual training plans, track your progress, and much more.',
      'fitness.p3': 'During development, special attention was given to user experience (UX), simple design (UI), and user-centered design (UCD).',
      'fitness.insights': 'Insights into the app',
      'stuff.title': 'Stuff',
      'stuff.prefix': 'Here is',
      'stuff.live': 'live',
      'stuff.text': 'my current Stuff Page from Figma, where I regularly create small icons, logos, and much more. With a bit of luck you can catch me live while I follow my passion.',
      'website.title': 'About this Website',
      'website.p1': 'Welcome to roger-wetter.com! This website is a personal project that I developed completely from scratch. My goal was to improve my skills in HTML, CSS, and JavaScript while creating a platform to present my work and interests.',
      'website.h2.dev': 'Built from scratch:',
      'website.p2': 'Every element of this website was carefully programmed by me, from the user interface design to the implementation of interactive functions. I am always striving to improve it and add new features.',
      'website.h2.os': 'Open Source:',
      'website.p3': 'The complete source code of this website is available on GitHub. Feel free to have a look and suggest improvements. Your feedback is always welcome.',
      'website.repo': 'GitHub Repository',
      'website.p4': 'Thank you for your visit and your interest in my work!',
      'connect4.newGame': 'New game',
      'connect4.undo': 'Undo',
      'connect4.turnRed': "It's 🔴 Red's turn!",
      'connect4.turnBlue': "It's 🔵 Blue's turn!",
      'connect4.playAgain': 'Let us play again! {turn}',
      'connect4.winner': 'The player with the {color} coins has won!',
      'connect4.colorRed': 'red',
      'connect4.colorBlue': 'blue',
      'connect4.draw': 'Draw! Click the board to play again.',
      'gameOfLife.description': 'Create a pattern and watch it evolve according to Conway’s Game of Life.',
      'gameOfLife.gridRows': 'Rows',
      'gameOfLife.gridColumns': 'Columns',
      'gameOfLife.wrapEdges': 'Connect edges',
      'gameOfLife.settings': 'Grid settings',
      'gameOfLife.settingsTitle': 'Grid size',
      'gameOfLife.info': 'Game rules',
      'gameOfLife.infoTitle': 'How the Game of Life works',
      'gameOfLife.patterns': 'Starting patterns',
      'gameOfLife.patternsTitle': 'Choose a starting pattern',
      'gameOfLife.patternsHint': 'Choosing a pattern replaces the current grid.',
      'gameOfLife.patternGlider': 'Glider',
      'gameOfLife.patternBlinker': 'Blinker',
      'gameOfLife.patternBeacon': 'Beacon',
      'gameOfLife.patternPulsar': 'Pulsar',
      'gameOfLife.patternGosperGun': 'Gosper glider gun',
      'gameOfLife.patternRandomMix': 'Random mix',
      'gameOfLife.patternRandomMixDetail': 'Several fitting patterns, placed randomly',
      'gameOfLife.patternRequires': 'Requires at least {width} columns × {height} rows.',
      'gameOfLife.infoIntro': 'Conway’s Game of Life is a cellular automaton: a grid of cells that are alive or dead. The whole grid advances one generation at a time.',
      'gameOfLife.infoSurvival': 'A living cell survives with two or three live neighbours. With fewer than two or more than three, it dies.',
      'gameOfLife.infoBirth': 'A dead cell becomes alive when exactly three neighbours are alive.',
      'gameOfLife.infoEdges': 'When edge connection is enabled, cells leaving one side enter from the opposite side.',
      'gameOfLife.apply': 'Apply',
      'gameOfLife.close': 'Close',
      'gameOfLife.previous': 'Previous generation',
      'gameOfLife.next': 'Next generation',
      'gameOfLife.play': 'Play',
      'gameOfLife.pause': 'Pause',
      'gameOfLife.clear': 'Clear',
      'gameOfLife.generation': 'Generation {generation} · {alive} live cells',
      'gameOfLife.repeated': 'Pattern repeated; simulation stopped',
      'gameOfLife.cell': 'Row {row}, column {column}: {state}',
      'gameOfLife.alive': 'alive',
      'gameOfLife.dead': 'dead',
      'drawboard.clear': 'Clear canvas',
      'drawboard.eraser': 'Toggle eraser',
      'drawboard.color': 'Pick drawing color',
      'drawboard.width': 'Set line width',
      'drawboard.save': 'Save to gallery',
      'drawboard.canvas': 'Drawing area',
      'drawboard.confirmClear': 'Are you sure you want to clear the whole canvas?',
      'drawboard.empty': 'Draw something first before saving it to the gallery.',
      'drawboard.promptName': 'Name for your image:',
      'drawboard.invalidName': 'Please enter a valid image name.',
      'drawboard.publicWarning': 'Warning: Gallery content is visible to all visitors. Please do not share private data. Do you still want to save this image?',
      'drawboard.saved': 'Saved! You can now find your image in the gallery.',
      'drawboard.submitPrompt': 'Do you also want to submit this image for review so it may become a permanent part of the public gallery? Click OK to open a GitHub issue, or Cancel to keep it local only.',
      'drawboard.submission.titlePrefix': 'Gallery submission',
      'drawboard.submission.imageName': 'Image name',
      'drawboard.submission.instructions': 'Please drag and drop the PNG file your browser just downloaded into this issue body, then submit. The owner will review it and create a pull request automatically.',
      'drawboard.submission.opening': 'Opening submission form…',
      'drawboard.submission.opened': 'Saved locally. Please complete the submission in the new tab.',
      '404.title': 'Oops! 404 Error',
      '404.p1': 'Looks like you took a wrong turn!',
      '404.p2': 'But hey, don’t worry! You can always go',
      '404.back': 'back to the homepage'
    },
    de: {
      'common.privacyNotice': 'Datenschutzhinweis',
      'common.language': 'Sprache',
      'common.skipToContent': 'Zum Hauptinhalt springen',
      'common.themeToggle': 'Dunkelmodus umschalten',
      'common.language.en': 'English',
      'common.language.de': 'Deutsch',
      'common.language.fr': 'Français',
      'common.language.it': 'Italiano',
      'common.language.rm': 'Rumantsch',
      'nav.connect4': '4gewinnt',
      'nav.drawboard': 'Drawboard',
      'nav.gallery': 'Galerie',
      'nav.gameOfLife': 'Game of Life',
      'home.explore': 'Entdecke Roger Wetter!',
      'gallery.empty': 'Keine Bilder vorhanden.',
      'gallery.image.one': 'Bild',
      'gallery.image.many': 'Bilder',
      'gallery.loaded': '{count} {word} geladen.',
      'gallery.loadedOwn': '{count} {word} geladen ({own} von dir erstellt).',
      'gallery.badge.drawboard': 'Drawboard',
      'gallery.badge.public': 'Öffentlich',
      'gallery.error': 'Fehler beim Laden der Bilder (HTTP {status}).',
      'fitness.title': 'Willkommen zur Fitness-App!',
      'fitness.p1': 'Die Fitness-App ist das Ergebnis meiner Bachelorarbeit an der ZHAW. Sie wurde entwickelt, um Ihnen dabei zu helfen, Ihre Fitnessziele zu erreichen, egal ob es um Muskelaufbau, Gewichtsabnahme oder allgemeine Fitness geht.',
      'fitness.p2': 'Mit unserer App können Sie individuelle Trainingspläne erstellen, Ihre Fortschritte verfolgen und vieles mehr.',
      'fitness.p3': 'Bei der Entwicklung wurde besonders auf Benutzererfahrung (UX), simples Design (UI) und die Nutzerzentrierung (UCD) geachtet.',
      'fitness.insights': 'Einblicke in die App',
      'stuff.title': 'Stuff',
      'stuff.prefix': 'Hier ist',
      'stuff.live': 'live',
      'stuff.text': 'meine aktuelle Stuff-Page von Figma, in der ich regelmässig kleine Icons, Logos und vieles mehr erstelle. Mit etwas Glück erwischt man mich live bei meiner Leidenschaft.',
      'website.title': 'Über diese Website',
      'website.p1': 'Herzlich willkommen auf roger-wetter.com! Diese Website ist ein persönliches Projekt, das ich von Grund auf selbst entwickelt habe. Mein Ziel war es, meine Fähigkeiten in HTML, CSS und JavaScript zu verbessern und gleichzeitig eine Plattform zu schaffen, um meine Arbeit und Interessen zu präsentieren.',
      'website.h2.dev': 'Eigenentwicklung:',
      'website.p2': 'Jedes Element dieser Website wurde sorgfältig von mir programmiert, angefangen von der Gestaltung der Benutzeroberfläche bis hin zur Implementierung interaktiver Funktionen. Ich bin stets bestrebt, sie zu verbessern und neue Features hinzuzufügen.',
      'website.h2.os': 'Open Source:',
      'website.p3': 'Der gesamte Quellcode dieser Website ist auf GitHub verfügbar. Sie können ihn sich gerne ansehen und Verbesserungsvorschläge machen. Ihr Feedback ist immer willkommen.',
      'website.repo': 'GitHub-Repository',
      'website.p4': 'Vielen Dank für Ihren Besuch und Ihr Interesse an meiner Arbeit!',
      'connect4.newGame': 'Neues Spiel',
      'connect4.undo': 'Rückgängig',
      'connect4.turnRed': '🔴 Rot ist am Zug!',
      'connect4.turnBlue': '🔵 Blau ist am Zug!',
      'connect4.playAgain': 'Noch eine Runde! {turn}',
      'connect4.winner': 'Der Spieler mit den {color} Steinen hat gewonnen!',
      'connect4.colorRed': 'roten',
      'connect4.colorBlue': 'blauen',
      'connect4.draw': 'Unentschieden! Klicke auf das Spielfeld, um erneut zu spielen.',
      'gameOfLife.description': 'Erstelle ein Muster und beobachte, wie es sich nach den Regeln von Conways Game of Life entwickelt.',
      'gameOfLife.gridRows': 'Zeilen',
      'gameOfLife.gridColumns': 'Spalten',
      'gameOfLife.wrapEdges': 'Ränder verbinden',
      'gameOfLife.settings': 'Raster einstellen',
      'gameOfLife.settingsTitle': 'Rastergrösse',
      'gameOfLife.info': 'Spielregeln',
      'gameOfLife.infoTitle': 'So funktioniert Game of Life',
      'gameOfLife.patterns': 'Startmuster',
      'gameOfLife.patternsTitle': 'Startmuster wählen',
      'gameOfLife.patternsHint': 'Das gewählte Muster ersetzt das aktuelle Raster.',
      'gameOfLife.patternGlider': 'Gleiter',
      'gameOfLife.patternBlinker': 'Blinker',
      'gameOfLife.patternBeacon': 'Leuchtfeuer',
      'gameOfLife.patternPulsar': 'Pulsar',
      'gameOfLife.patternGosperGun': 'Gosper-Gleiterkanone',
      'gameOfLife.patternRandomMix': 'Zufallsmix',
      'gameOfLife.patternRandomMixDetail': 'Mehrere passende Muster, zufällig verteilt',
      'gameOfLife.patternRequires': 'Benötigt mindestens {width} Spalten × {height} Zeilen.',
      'gameOfLife.infoIntro': 'Conways Game of Life ist ein zellulärer Automat: ein Raster aus lebenden und toten Zellen. Das gesamte Raster entwickelt sich Generation für Generation.',
      'gameOfLife.infoSurvival': 'Eine lebende Zelle überlebt mit zwei oder drei lebenden Nachbarn. Bei weniger als zwei oder mehr als drei stirbt sie.',
      'gameOfLife.infoBirth': 'Eine tote Zelle wird lebendig, wenn genau drei Nachbarzellen leben.',
      'gameOfLife.infoEdges': 'Wenn die Ränder verbunden sind, treten Zellen auf der gegenüberliegenden Seite wieder ein.',
      'gameOfLife.apply': 'Übernehmen',
      'gameOfLife.close': 'Schliessen',
      'gameOfLife.previous': 'Vorherige Generation',
      'gameOfLife.next': 'Nächste Generation',
      'gameOfLife.play': 'Start',
      'gameOfLife.pause': 'Pause',
      'gameOfLife.clear': 'Leeren',
      'gameOfLife.generation': 'Generation {generation} · {alive} lebende Zellen',
      'gameOfLife.repeated': 'Muster wiederholt sich; Simulation gestoppt',
      'gameOfLife.cell': 'Zeile {row}, Spalte {column}: {state}',
      'gameOfLife.alive': 'lebendig',
      'gameOfLife.dead': 'tot',
      'drawboard.clear': 'Zeichenfläche leeren',
      'drawboard.eraser': 'Radierer umschalten',
      'drawboard.color': 'Zeichenfarbe wählen',
      'drawboard.width': 'Linienstärke festlegen',
      'drawboard.save': 'In Galerie speichern',
      'drawboard.canvas': 'Zeichenbereich',
      'drawboard.confirmClear': 'Möchtest du wirklich die ganze Zeichenfläche löschen?',
      'drawboard.empty': 'Zeichne erst etwas, bevor du es in die Galerie speicherst.',
      'drawboard.promptName': 'Name für dein Bild:',
      'drawboard.invalidName': 'Bitte gib einen gültigen Bildnamen ein.',
      'drawboard.publicWarning': 'Achtung: Galerie-Inhalte sind öffentlich sichtbar und für alle Besucher einsehbar. Bitte teile keine privaten Daten. Möchtest du das Bild trotzdem speichern?',
      'drawboard.saved': 'Gespeichert! Du findest dein Bild jetzt in der Galerie.',
      'drawboard.submitPrompt': 'Möchtest du dieses Bild auch zur Prüfung einreichen, damit es fix Teil der öffentlichen Galerie werden kann? OK öffnet ein GitHub-Issue, Abbrechen speichert es nur lokal.',
      'drawboard.submission.titlePrefix': 'Galerie-Einreichung',
      'drawboard.submission.imageName': 'Bildname',
      'drawboard.submission.instructions': 'Bitte ziehe die PNG-Datei, die dein Browser gerade heruntergeladen hat, in dieses Issue und sende es ab. Roger schaut es an und ein Pull Request wird automatisch erstellt.',
      'drawboard.submission.opening': 'Einreichungsformular wird geöffnet…',
      'drawboard.submission.opened': 'Lokal gespeichert. Bitte schliess die Einreichung im neuen Tab ab.',
      '404.title': 'Hoppla! 404-Fehler',
      '404.p1': 'Sieht so aus, als wärst du falsch abgebogen!',
      '404.p2': 'Keine Sorge! Du kannst jederzeit',
      '404.back': 'zur Startseite zurück'
    },
    fr: {
      'common.privacyNotice': 'Avis de confidentialité',
      'common.language': 'Langue',
      'common.skipToContent': 'Aller au contenu principal',
      'common.themeToggle': 'Basculer le mode sombre',
      'common.language.en': 'English',
      'common.language.de': 'Deutsch',
      'common.language.fr': 'Français',
      'common.language.it': 'Italiano',
      'common.language.rm': 'Rumantsch',
      'nav.connect4': 'Puissance 4',
      'nav.drawboard': 'Drawboard',
      'nav.gallery': 'Galerie',
      'nav.gameOfLife': 'Jeu de la vie',
      'home.explore': 'Découvrez Roger Wetter!',
      'gallery.empty': 'Aucune image disponible.',
      'gallery.image.one': 'image',
      'gallery.image.many': 'images',
      'gallery.loaded': '{count} {word} chargées.',
      'gallery.loadedOwn': '{count} {word} chargées ({own} créées par vous).',
      'gallery.badge.drawboard': 'Drawboard',
      'gallery.badge.public': 'Public',
      'gallery.error': 'Erreur lors du chargement des images (HTTP {status}).',
      'fitness.title': 'Bienvenue dans l’application Fitness!',
      'fitness.p1': 'L’application Fitness est le résultat de mon travail de bachelor à la ZHAW. Elle a été développée pour vous aider à atteindre vos objectifs de forme, que ce soit la prise de muscle, la perte de poids ou la forme générale.',
      'fitness.p2': 'Avec notre application, vous pouvez créer des plans d’entraînement individuels, suivre vos progrès, et bien plus encore.',
      'fitness.p3': 'Pendant le développement, une attention particulière a été portée à l’expérience utilisateur (UX), à un design simple (UI) et à la conception centrée utilisateur (UCD).',
      'fitness.insights': 'Aperçus de l’application',
      'stuff.title': 'Stuff',
      'stuff.prefix': 'Voici',
      'stuff.live': 'en direct',
      'stuff.text': 'ma page Stuff actuelle sur Figma, où je crée régulièrement de petites icônes, des logos et bien plus encore. Avec un peu de chance, vous me verrez en direct pendant que je poursuis ma passion.',
      'website.title': 'À propos de ce site web',
      'website.p1': 'Bienvenue sur roger-wetter.com! Ce site web est un projet personnel que j’ai développé entièrement de zéro. Mon objectif était d’améliorer mes compétences en HTML, CSS et JavaScript tout en créant une plateforme pour présenter mon travail et mes centres d’intérêt.',
      'website.h2.dev': 'Développement personnel:',
      'website.p2': 'Chaque élément de ce site web a été programmé avec soin par moi, de la conception de l’interface utilisateur à l’implémentation de fonctions interactives. Je cherche constamment à l’améliorer et à ajouter de nouvelles fonctionnalités.',
      'website.h2.os': 'Open source:',
      'website.p3': 'Le code source complet de ce site web est disponible sur GitHub. N’hésitez pas à le consulter et à proposer des améliorations. Vos retours sont toujours les bienvenus.',
      'website.repo': 'Dépôt GitHub',
      'website.p4': 'Merci pour votre visite et pour l’intérêt porté à mon travail!',
      'connect4.newGame': 'Nouvelle partie',
      'connect4.undo': 'Annuler',
      'connect4.turnRed': '🔴 Au tour de Rouge!',
      'connect4.turnBlue': '🔵 Au tour de Bleu!',
      'connect4.playAgain': 'On rejoue! {turn}',
      'connect4.winner': 'Le joueur avec les jetons {color} a gagné!',
      'connect4.colorRed': 'rouges',
      'connect4.colorBlue': 'bleus',
      'connect4.draw': 'Égalité! Cliquez sur le plateau pour rejouer.',
      'gameOfLife.description': 'Créez un motif et observez son évolution selon les règles du jeu de la vie de Conway.',
      'gameOfLife.gridRows': 'Lignes',
      'gameOfLife.gridColumns': 'Colonnes',
      'gameOfLife.wrapEdges': 'Relier les bords',
      'gameOfLife.settings': 'Paramètres de la grille',
      'gameOfLife.settingsTitle': 'Taille de la grille',
      'gameOfLife.info': 'Règles du jeu',
      'gameOfLife.infoTitle': 'Fonctionnement du jeu de la vie',
      'gameOfLife.patterns': 'Motifs de départ',
      'gameOfLife.patternsTitle': 'Choisir un motif de départ',
      'gameOfLife.patternsHint': 'Le motif choisi remplacera la grille actuelle.',
      'gameOfLife.patternGlider': 'Planeur',
      'gameOfLife.patternBlinker': 'Clignotant',
      'gameOfLife.patternBeacon': 'Balise',
      'gameOfLife.patternPulsar': 'Pulsar',
      'gameOfLife.patternGosperGun': 'Canon à planeurs de Gosper',
      'gameOfLife.patternRandomMix': 'Mélange aléatoire',
      'gameOfLife.patternRandomMixDetail': 'Plusieurs motifs adaptés, placés au hasard',
      'gameOfLife.patternRequires': 'Nécessite au moins {width} colonnes × {height} lignes.',
      'gameOfLife.infoIntro': 'Le jeu de la vie de Conway est un automate cellulaire : une grille de cellules vivantes ou mortes qui évolue génération après génération.',
      'gameOfLife.infoSurvival': 'Une cellule vivante survit avec deux ou trois voisines vivantes. Avec moins de deux ou plus de trois, elle meurt.',
      'gameOfLife.infoBirth': 'Une cellule morte devient vivante lorsque exactement trois voisines sont vivantes.',
      'gameOfLife.infoEdges': 'Lorsque les bords sont reliés, une cellule quittant un côté réapparaît du côté opposé.',
      'gameOfLife.apply': 'Appliquer',
      'gameOfLife.close': 'Fermer',
      'gameOfLife.previous': 'Génération précédente',
      'gameOfLife.next': 'Génération suivante',
      'gameOfLife.play': 'Jouer',
      'gameOfLife.pause': 'Pause',
      'gameOfLife.clear': 'Effacer',
      'gameOfLife.generation': 'Génération {generation} · {alive} cellules vivantes',
      'gameOfLife.repeated': 'Motif répété ; simulation arrêtée',
      'gameOfLife.cell': 'Ligne {row}, colonne {column} : {state}',
      'gameOfLife.alive': 'vivante',
      'gameOfLife.dead': 'morte',
      'drawboard.clear': 'Effacer le canevas',
      'drawboard.eraser': 'Activer/désactiver la gomme',
      'drawboard.color': 'Choisir la couleur',
      'drawboard.width': 'Définir l’épaisseur',
      'drawboard.save': 'Enregistrer dans la galerie',
      'drawboard.canvas': 'Zone de dessin',
      'drawboard.confirmClear': 'Voulez-vous vraiment effacer tout le canevas?',
      'drawboard.empty': 'Dessinez d’abord quelque chose avant de l’enregistrer dans la galerie.',
      'drawboard.promptName': 'Nom de votre image:',
      'drawboard.invalidName': 'Veuillez saisir un nom d’image valide.',
      'drawboard.publicWarning': 'Attention: Le contenu de la galerie est visible publiquement par tous les visiteurs. Ne partagez pas de données privées. Voulez-vous quand même enregistrer cette image?',
      'drawboard.saved': 'Enregistré! Votre image se trouve maintenant dans la galerie.',
      'drawboard.submitPrompt': 'Voulez-vous aussi soumettre cette image pour examen afin qu’elle puisse intégrer la galerie publique? OK ouvre un ticket GitHub, Annuler la garde uniquement en local.',
      'drawboard.submission.titlePrefix': 'Soumission galerie',
      'drawboard.submission.imageName': 'Nom de l’image',
      'drawboard.submission.instructions': 'Veuillez glisser-déposer le fichier PNG que votre navigateur vient de télécharger dans le corps du ticket, puis envoyer. Le propriétaire l’examinera et une pull request sera créée automatiquement.',
      'drawboard.submission.opening': 'Ouverture du formulaire de soumission…',
      'drawboard.submission.opened': 'Enregistré localement. Veuillez compléter la soumission dans le nouvel onglet.',
      '404.title': 'Oups! Erreur 404',
      '404.p1': 'On dirait que vous avez pris un mauvais chemin!',
      '404.p2': 'Pas de souci! Vous pouvez toujours',
      '404.back': 'retourner à la page d’accueil'
    },
    it: {
      'common.privacyNotice': 'Informativa sulla privacy',
      'common.language': 'Lingua',
      'common.skipToContent': 'Vai al contenuto principale',
      'common.themeToggle': 'Attiva/disattiva modalità scura',
      'common.language.en': 'English',
      'common.language.de': 'Deutsch',
      'common.language.fr': 'Français',
      'common.language.it': 'Italiano',
      'common.language.rm': 'Rumantsch',
      'nav.connect4': 'Forza 4',
      'nav.drawboard': 'Drawboard',
      'nav.gallery': 'Galleria',
      'nav.gameOfLife': 'Gioco della vita',
      'home.explore': 'Scopri Roger Wetter!',
      'gallery.empty': 'Nessuna immagine disponibile.',
      'gallery.image.one': 'immagine',
      'gallery.image.many': 'immagini',
      'gallery.loaded': '{count} {word} caricate.',
      'gallery.loadedOwn': '{count} {word} caricate ({own} create da te).',
      'gallery.badge.drawboard': 'Drawboard',
      'gallery.badge.public': 'Pubblico',
      'gallery.error': 'Errore durante il caricamento delle immagini (HTTP {status}).',
      'fitness.title': 'Benvenuto nell’app Fitness!',
      'fitness.p1': 'L’app Fitness è il risultato della mia tesi di bachelor alla ZHAW. È stata sviluppata per aiutarti a raggiungere i tuoi obiettivi di fitness, che si tratti di aumento muscolare, perdita di peso o benessere generale.',
      'fitness.p2': 'Con la nostra app puoi creare piani di allenamento personalizzati, monitorare i tuoi progressi e molto altro.',
      'fitness.p3': 'Durante lo sviluppo è stata data particolare attenzione all’esperienza utente (UX), a un design semplice (UI) e alla progettazione centrata sull’utente (UCD).',
      'fitness.insights': 'Panoramica dell’app',
      'stuff.title': 'Stuff',
      'stuff.prefix': 'Qui trovi',
      'stuff.live': 'in diretta',
      'stuff.text': 'la mia attuale pagina Stuff su Figma, dove creo regolarmente piccole icone, loghi e molto altro. Con un po’ di fortuna puoi trovarmi online mentre seguo la mia passione.',
      'website.title': 'Informazioni su questo sito',
      'website.p1': 'Benvenuto su roger-wetter.com! Questo sito è un progetto personale che ho sviluppato interamente da zero. Il mio obiettivo era migliorare le mie competenze in HTML, CSS e JavaScript, creando al contempo una piattaforma per presentare il mio lavoro e i miei interessi.',
      'website.h2.dev': 'Sviluppo autonomo:',
      'website.p2': 'Ogni elemento di questo sito è stato programmato con cura da me, dalla progettazione dell’interfaccia utente all’implementazione di funzionalità interattive. Mi impegno costantemente a migliorarlo e ad aggiungere nuove funzionalità.',
      'website.h2.os': 'Open source:',
      'website.p3': 'L’intero codice sorgente di questo sito è disponibile su GitHub. Sentiti libero di consultarlo e proporre miglioramenti. Il tuo feedback è sempre benvenuto.',
      'website.repo': 'Repository GitHub',
      'website.p4': 'Grazie per la visita e per l’interesse nel mio lavoro!',
      'connect4.newGame': 'Nuova partita',
      'connect4.undo': 'Annulla',
      'connect4.turnRed': '🔴 Turno del Rosso!',
      'connect4.turnBlue': '🔵 Turno del Blu!',
      'connect4.playAgain': 'Giochiamo di nuovo! {turn}',
      'connect4.winner': 'Il giocatore con i dischi {color} ha vinto!',
      'connect4.colorRed': 'rossi',
      'connect4.colorBlue': 'blu',
      'connect4.draw': 'Pareggio! Clicca sul tabellone per giocare di nuovo.',
      'gameOfLife.description': 'Crea uno schema e osserva come evolve secondo le regole del Gioco della vita di Conway.',
      'gameOfLife.gridRows': 'Righe',
      'gameOfLife.gridColumns': 'Colonne',
      'gameOfLife.wrapEdges': 'Collega i bordi',
      'gameOfLife.settings': 'Impostazioni griglia',
      'gameOfLife.settingsTitle': 'Dimensione della griglia',
      'gameOfLife.info': 'Regole del gioco',
      'gameOfLife.infoTitle': 'Come funziona il Gioco della vita',
      'gameOfLife.patterns': 'Schemi iniziali',
      'gameOfLife.patternsTitle': 'Scegli uno schema iniziale',
      'gameOfLife.patternsHint': 'Lo schema scelto sostituirà la griglia attuale.',
      'gameOfLife.patternGlider': 'Aliante',
      'gameOfLife.patternBlinker': 'Lampeggiatore',
      'gameOfLife.patternBeacon': 'Faro',
      'gameOfLife.patternPulsar': 'Pulsar',
      'gameOfLife.patternGosperGun': 'Cannone planante di Gosper',
      'gameOfLife.patternRandomMix': 'Mix casuale',
      'gameOfLife.patternRandomMixDetail': 'Più schemi adatti, distribuiti casualmente',
      'gameOfLife.patternRequires': 'Richiede almeno {width} colonne × {height} righe.',
      'gameOfLife.infoIntro': 'Il Gioco della vita di Conway è un automa cellulare: una griglia di cellule vive o morte che evolve generazione dopo generazione.',
      'gameOfLife.infoSurvival': 'Una cellula viva sopravvive con due o tre vicine vive. Con meno di due o più di tre, muore.',
      'gameOfLife.infoBirth': 'Una cellula morta diventa viva quando esattamente tre vicine sono vive.',
      'gameOfLife.infoEdges': 'Quando i bordi sono collegati, una cellula che esce da un lato rientra dal lato opposto.',
      'gameOfLife.apply': 'Applica',
      'gameOfLife.close': 'Chiudi',
      'gameOfLife.previous': 'Generazione precedente',
      'gameOfLife.next': 'Generazione successiva',
      'gameOfLife.play': 'Avvia',
      'gameOfLife.pause': 'Pausa',
      'gameOfLife.clear': 'Pulisci',
      'gameOfLife.generation': 'Generazione {generation} · {alive} cellule vive',
      'gameOfLife.repeated': 'Schema ripetuto; simulazione fermata',
      'gameOfLife.cell': 'Riga {row}, colonna {column}: {state}',
      'gameOfLife.alive': 'viva',
      'gameOfLife.dead': 'morta',
      'drawboard.clear': 'Pulisci area di disegno',
      'drawboard.eraser': 'Attiva/disattiva gomma',
      'drawboard.color': 'Scegli colore di disegno',
      'drawboard.width': 'Imposta spessore linea',
      'drawboard.save': 'Salva nella galleria',
      'drawboard.canvas': 'Area di disegno',
      'drawboard.confirmClear': 'Vuoi davvero cancellare tutta l’area di disegno?',
      'drawboard.empty': 'Disegna prima qualcosa, poi salvalo nella galleria.',
      'drawboard.promptName': 'Nome della tua immagine:',
      'drawboard.invalidName': 'Inserisci un nome immagine valido.',
      'drawboard.publicWarning': 'Attenzione: I contenuti della galleria sono visibili pubblicamente a tutti i visitatori. Non condividere dati privati. Vuoi comunque salvare questa immagine?',
      'drawboard.saved': 'Salvato! Ora puoi trovare la tua immagine nella galleria.',
      'drawboard.submitPrompt': 'Vuoi anche inviare questa immagine per la revisione affinché possa entrare nella galleria pubblica? OK apre una issue GitHub, Annulla la mantiene solo in locale.',
      'drawboard.submission.titlePrefix': 'Invio galleria',
      'drawboard.submission.imageName': 'Nome immagine',
      'drawboard.submission.instructions': 'Trascina il file PNG appena scaricato dal tuo browser nel corpo della issue, quindi invia. Il proprietario esaminerà l’immagine e creerà automaticamente una pull request.',
      'drawboard.submission.opening': 'Apertura del modulo di invio…',
      'drawboard.submission.opened': 'Salvato localmente. Completa l’invio nella nuova scheda.',
      '404.title': 'Ops! Errore 404',
      '404.p1': 'Sembra che tu abbia preso una strada sbagliata!',
      '404.p2': 'Niente paura! Puoi sempre',
      '404.back': 'tornare alla homepage'
    },
    rm: {
      'common.privacyNotice': 'Infurmaziun davart la protecziun da datas',
      'common.language': 'Lingua',
      'common.skipToContent': 'Siglir al cuntegn principal',
      'common.themeToggle': 'Midar il modus stgir',
      'common.language.en': 'English',
      'common.language.de': 'Deutsch',
      'common.language.fr': 'Français',
      'common.language.it': 'Italiano',
      'common.language.rm': 'Rumantsch',
      'nav.connect4': '4 en lingia',
      'nav.drawboard': 'Drawboard',
      'nav.gallery': 'Galaria',
      'nav.gameOfLife': 'Game of Life',
      'home.explore': 'Scuvrir Roger Wetter!',
      'gallery.empty': 'Nagins maletgs disponibels.',
      'gallery.image.one': 'maletg',
      'gallery.image.many': 'maletgs',
      'gallery.loaded': '{count} {word} chargiads.',
      'gallery.loadedOwn': '{count} {word} chargiads ({own} creads da tai).',
      'gallery.badge.drawboard': 'Drawboard',
      'gallery.badge.public': 'Public',
      'gallery.error': 'I na pudeva betg chargiar ils maletgs (HTTP {status}).',
      'fitness.title': 'Bainvegni en la Fitness App!',
      'fitness.p1': 'La Fitness App è il resultat da mia lavur da bachelor a la ZHAW. Ella è vegnida sviluppada per gidar a cuntanscher tes finamiras da fitness, saja quai la construcziun da musculatura, la perdita da pais u la furma generala.',
      'fitness.p2': 'Cun nossa app pos ti crear plans d’exercizi individuals, suandar tes progress ed anc bler dapli.',
      'fitness.p3': 'Durant il svilup è vegnida dada ina attenziun speziala a l’experientscha d’utilisader (UX), a la concepziun simpla (UI) ed a la concepziun centrada sin l’utilisader (UCD).',
      'fitness.insights': 'Invista en l’app',
      'stuff.title': 'Stuff',
      'stuff.prefix': 'Qua è',
      'stuff.live': 'en directa',
      'stuff.text': 'mia pagina Stuff actuala sin Figma, nua che jau creesch regularmain pitschnas icons, logos ed anc bler dapli. Cun in pau fortuna pos ti ma chattar en directa durant che jau suond mia passiun.',
      'website.title': 'Davart questa website',
      'website.p1': 'Bainvegni sin roger-wetter.com! Questa website è in project persunal ch’jau hai sviluppà dal tuttafatg sez. Mia finamira era da meglierar mias abilitads en HTML, CSS e JavaScript e da crear a medem temp ina plattafurma per preschentar mia lavur e mes interess.',
      'website.h2.dev': 'Sviluppà sez:',
      'website.p2': 'Mintga element da questa website è vegnì programmà cun quità da mai, da la concepziun da l’interfatscha d’utilisader fin a la realisaziun da funcziuns interactivas. Jau ma stenta constantamain da la meglierar e da suppleir novas funcziuns.',
      'website.h2.os': 'Open Source:',
      'website.p3': 'L’entir code da funtauna da questa website è disponibel sin GitHub. Ta serva per guardar ed emprovar dad avanzar. Tes resun è adina bainvegnì.',
      'website.repo': 'Repositori GitHub',
      'website.p4': 'Grazia fitg per tia visita e per tes interess en mia lavur!',
      'connect4.newGame': 'Nov gieu',
      'connect4.undo': 'Annullar',
      'connect4.turnRed': 'Il turn da 🔴 cotschen!',
      'connect4.turnBlue': 'Il turn da 🔵 blau!',
      'connect4.playAgain': 'Giajain anc ina giada! {turn}',
      'connect4.winner': 'Il giuvader cun ils gettuns {color} ha gudagnà!',
      'connect4.colorRed': 'cotschens',
      'connect4.colorBlue': 'blaus',
      'connect4.draw': 'Empatti! Clicca sin il tablau per giugar danovamain.',
      'gameOfLife.description': 'Creescha in muster e observa co el sa sviluppa tenor las reglas dal Game of Life da Conway.',
      'gameOfLife.gridRows': 'Lingias',
      'gameOfLife.gridColumns': 'Colonnas',
      'gameOfLife.wrapEdges': 'Colliar ils urs',
      'gameOfLife.settings': 'Parameters da la rait',
      'gameOfLife.settingsTitle': 'Grondezza da la rait',
      'gameOfLife.info': 'Reglas dal gieu',
      'gameOfLife.infoTitle': 'Co funcziuna il Game of Life',
      'gameOfLife.patterns': 'Musters da partenza',
      'gameOfLife.patternsTitle': 'Tscherner in muster da partenza',
      'gameOfLife.patternsHint': 'Il muster tschernì remplazza la rait actuala.',
      'gameOfLife.patternGlider': 'Glider',
      'gameOfLife.patternBlinker': 'Blinker',
      'gameOfLife.patternBeacon': 'Beacon',
      'gameOfLife.patternPulsar': 'Pulsar',
      'gameOfLife.patternGosperGun': 'Gosper glider gun',
      'gameOfLife.patternRandomMix': 'Mascha casuala',
      'gameOfLife.patternRandomMixDetail': 'Plirs musters adattads, repartids a moda casuala',
      'gameOfLife.patternRequires': 'Basegna almain {width} colonnas × {height} lingias.',
      'gameOfLife.infoIntro': 'Il Game of Life da Conway è in automat cellular: ina rait da cellas vivas u mortas che sa mida generaziun per generaziun.',
      'gameOfLife.infoSurvival': 'Ina cella viva surviva cun duas u trais vischinas vivas. Cun damain che duas u dapli che trais, ella mora.',
      'gameOfLife.infoBirth': 'Ina cella morta daventa viva, sch’exactamain trais vischinas èn vivas.',
      'gameOfLife.infoEdges': 'Sch’ils urs èn colliads, ina cella che banduna in flanc vegn pü torna dal flanc contrari.',
      'gameOfLife.apply': 'Applitgar',
      'gameOfLife.close': 'Serrar',
      'gameOfLife.previous': 'Generaziun precedenta',
      'gameOfLife.next': 'Proxima generaziun',
      'gameOfLife.play': 'Cumenzar',
      'gameOfLife.pause': 'Pausa',
      'gameOfLife.clear': 'Stizzar',
      'gameOfLife.generation': 'Generaziun {generation} · {alive} cellas vivas',
      'gameOfLife.repeated': 'Il muster sa repeta; simulaziun stoppada',
      'gameOfLife.cell': 'Lingia {row}, colonna {column}: {state}',
      'gameOfLife.alive': 'viva',
      'gameOfLife.dead': 'mort',
      'drawboard.clear': 'Stizzar il tablau',
      'drawboard.eraser': 'Activar/deactivar la gumma',
      'drawboard.color': 'Tscherner la colur',
      'drawboard.width': 'Definir la grossezza da la lingia',
      'drawboard.save': 'Salvar en la galaria',
      'drawboard.canvas': 'Zona da dissegnar',
      'drawboard.confirmClear': 'Vuls ti propi stizzar tut il tablau?',
      'drawboard.empty': 'Dissegna pli baud insatge avant che ti al salvas en la galaria.',
      'drawboard.promptName': 'Num per tes maletg:',
      'drawboard.invalidName': 'Per plaschair endatescha in num da maletg valaivel.',
      'drawboard.publicWarning': 'Attenziun: Il cuntegn da la galaria è vesaivel publicamain a tut ils visitaders. Na cundivida betg datas privatas. Vuls ti tuttina salvar quest maletg?',
      'drawboard.saved': 'Salvà! Ussa pos ti chattar tes maletg en la galaria.',
      'drawboard.submitPrompt': 'Vuls ti era inoltrar quest maletg per la revisiun, per ch\'el possia daventar part fixa da la galaria publica? OK avra in issue GitHub, Interrumper al tegna mo localmain.',
      'drawboard.submission.titlePrefix': 'Inoltraziun galaria',
      'drawboard.submission.imageName': 'Num dal maletg',
      'drawboard.submission.instructions': 'Per plaschair trair la datoteca PNG che tes navigatur ha gist telechargià en il corp da quest issue ed al trametter. Il possessur al revedrà ed in pull request vegn creà automaticamain.',
      'drawboard.submission.opening': 'Avrir il formular d\'inoltraziun…',
      'drawboard.submission.opened': 'Salvà localmain. Per plaschair finescha l\'inoltraziun en il nov tab.',
      '404.title': 'Ups! Errur 404',
      '404.p1': 'I para che ti saja ì en l’incorrecta direcziun!',
      '404.p2': 'Ma na ta fa betg quitads! Ti pos adina turnar',
      '404.back': 'a la pagina da partenza'
    }
  };

  const normalizeLanguage = (value) => {
    if (!value || typeof value !== 'string') return null;
    const short = value.toLowerCase().split(/[-_]/)[0];
    return SUPPORTED_LANGUAGES.includes(short) ? short : null;
  };

  const getPreferredLanguage = () => {
    const stored = normalizeLanguage(localStorage.getItem(STORAGE_KEY));
    if (stored) return stored;
    const browserLanguages = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
    for (const candidate of browserLanguages) {
      const normalized = normalizeLanguage(candidate);
      if (normalized) return normalized;
    }
    return 'en';
  };

  let currentLanguage = getPreferredLanguage();

  const interpolate = (template, values = {}) =>
    template.replace(/\{(\w+)\}/g, (match, key) => (values[key] ?? match));

  const t = (key, values = {}) => {
    const entry = translations[currentLanguage]?.[key] ?? translations.en[key] ?? key;
    return typeof entry === 'string' ? interpolate(entry, values) : key;
  };

  const applyTranslations = () => {
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
      element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll('[data-i18n-title]').forEach((element) => {
      element.setAttribute('title', t(element.dataset.i18nTitle));
    });
  };

  const SMALL_SCREEN_QUERY = '(max-device-width: 500px)';
  const smallScreenMedia = typeof window.matchMedia === 'function' ? window.matchMedia(SMALL_SCREEN_QUERY) : null;
  const isSmallScreen = () => !!(smallScreenMedia && smallScreenMedia.matches);
  const getLanguageOptionLabel = (language) =>
    isSmallScreen() ? language.toLowerCase() : t(`common.language.${language}`);

  const buildFooterLanguageSelector = () => {
    const footer = document.querySelector('footer');
    if (!footer || footer.querySelector('.language-selector')) return;
    const privacyLink = footer.querySelector('a[href*="privacy"]');
    if (!privacyLink) return;
    privacyLink.dataset.i18n = 'common.privacyNotice';

    const wrapper = document.createElement('span');
    wrapper.className = 'language-selector';

    const separator = document.createElement('span');
    separator.className = 'language-selector__separator';
    separator.textContent = ' · ';

    const label = document.createElement('label');
    label.className = 'sr-only';
    label.setAttribute('for', 'site-language-select');
    label.dataset.i18n = 'common.language';

    const select = document.createElement('select');
    select.id = 'site-language-select';
    select.className = 'language-selector__select';
    select.setAttribute('aria-label', t('common.language'));

    SUPPORTED_LANGUAGES.forEach((language) => {
      const option = document.createElement('option');
      option.value = language;
      option.textContent = getLanguageOptionLabel(language);
      if (language === currentLanguage) option.selected = true;
      select.appendChild(option);
    });

    select.addEventListener('change', (event) => {
      setLanguage(event.target.value, true);
    });

    wrapper.appendChild(separator);
    wrapper.appendChild(label);
    wrapper.appendChild(select);
    privacyLink.insertAdjacentElement('afterend', wrapper);
  };

  const updateLanguageSelector = () => {
    const select = document.getElementById('site-language-select');
    if (!select) return;
    select.setAttribute('aria-label', t('common.language'));
    Array.from(select.options).forEach((option) => {
      option.textContent = getLanguageOptionLabel(option.value);
      option.selected = option.value === currentLanguage;
    });
  };

  if (smallScreenMedia) {
    const onSmallScreenChange = () => updateLanguageSelector();
    if (typeof smallScreenMedia.addEventListener === 'function') {
      smallScreenMedia.addEventListener('change', onSmallScreenChange);
    } else if (typeof smallScreenMedia.addListener === 'function') {
      smallScreenMedia.addListener(onSmallScreenChange);
    }
  }

  const ensureSkipLink = () => {
    if (document.querySelector('.skip-link')) return;
    const main = document.querySelector('main') || document.querySelector('[role="main"]');
    if (!main) return;
    if (!main.id) main.id = 'main-content';
    const skipLink = document.createElement('a');
    skipLink.href = `#${main.id}`;
    skipLink.className = 'skip-link';
    skipLink.dataset.i18n = 'common.skipToContent';
    document.body.insertAdjacentElement('afterbegin', skipLink);
  };

  const setLanguage = (language, persist = false) => {
    const normalized = normalizeLanguage(language) || 'en';
    currentLanguage = normalized;
    if (persist) localStorage.setItem(STORAGE_KEY, normalized);
    applyTranslations();
    updateLanguageSelector();
    document.dispatchEvent(new CustomEvent('rw:language-changed', { detail: { language: normalized } }));
  };

  const getLanguage = () => currentLanguage;

  const onLanguageChange = (handler) => {
    document.addEventListener('rw:language-changed', handler);
  };

  window.RW_I18N = { t, setLanguage, getLanguage, onLanguageChange };

  document.addEventListener('DOMContentLoaded', () => {
    ensureSkipLink();
    buildFooterLanguageSelector();
    setLanguage(currentLanguage, false);
  });
})();
