export const chapters = [
  ['Les bases', 'Distinguer les besoins de sécurité et reconnaître la représentation des données.'],
  [
    'Le hachage',
    'Lire une empreinte SHA-256 et expliquer pourquoi deux messages proches donnent des résultats très différents.',
  ],
  [
    'L’intégrité',
    'Vérifier un fichier, choisir une référence fiable et comprendre le stockage des mots de passe.',
  ],
  ['Le chiffrement', 'Utiliser une clé secrète et comprendre ce que vérifie AES-GCM.'],
  ['Les clés publiques', 'Suivre un envoi confidentiel et vérifier l’identité de son auteur.'],
  ['La mise en pratique', 'Choisir les mécanismes adaptés et justifier une solution complète.'],
]
function unit(title, intro, points, example, reading) {
  return { title, intro, points, example, reading }
}
function demo(lab, title, intro, reading) {
  return { lab, title, intro, reading }
}
export const slides = [
  unit(
    'Un relevé de notes à protéger',
    'La scolarité envoie à Lina un relevé qui indique 12/20. Que doit pouvoir vérifier Lina avant de lui faire confiance ?',
    [
      ['Confidentialité', 'Seuls les destinataires autorisés doivent pouvoir lire les notes.'],
      [
        'Intégrité',
        'Le passage de 12 à 17 doit être détecté, même si le document garde le même aspect.',
      ],
      ['Authenticité', 'Lina veut vérifier que l’établissement a bien émis le relevé.'],
    ],
    [
      'Trois questions à poser',
      ['Qui peut lire le fichier ?', 'Les données ont-elles changé ?', 'Qui en garantit l’origine ?'],
      'Chaque réponse conduit à un choix technique différent.',
    ],
    [
      'Imaginez que le secrétariat publie le relevé sur une page accessible à tous. Même si personne ne le modifie et si le document est authentique, sa confidentialité est perdue. La lecture non autorisée suffit à créer le problème.',
      'Supposons maintenant que Lina reçoive un fichier chiffré. Une personne peut lui envoyer un autre document, chiffré lui aussi, qui lui attribue 17/20. Le fait que Lina réussisse à l’ouvrir ne prouve pas qui l’a rédigé.',
      'Une signature numérique apporte cette preuve si Lina connaît la véritable clé de vérification de la scolarité. Tout au long du cours, demandez-vous quelle information Lina doit déjà posséder pour faire confiance au résultat.',
    ],
  ),
  unit(
    'Ce que traite un algorithme',
    'Un texte, une image et un PDF ont un point commun. Une fois enregistrés, ce sont des suites d’octets.',
    [
      [
        'Le bit et l’octet',
        'Un bit vaut 0 ou 1. Huit bits forment un octet, qui peut prendre 256 valeurs.',
      ],
      [
        'L’hexadécimal',
        'Un chiffre de 0 à 9 ou de A à F représente quatre bits. Deux chiffres suffisent donc pour un octet.',
      ],
      [
        'Le texte en UTF-8',
        'Un caractère peut occuper plusieurs octets. Compter des lettres ne donne pas toujours la taille du message.',
      ],
    ],
    [
      'Le mot « clé » en UTF-8',
      ['c    63', 'l    6C', 'é    C3 A9'],
      'Trois lettres occupent quatre octets, donc 32 bits.',
    ],
    [
      'Pour lire une valeur hexadécimale, séparez-la en paires. Dans 63 6C C3 A9, la première paire vaut 6 × 16 + 3, soit 99 en décimal. C’est le code de la lettre c. En binaire, cet octet s’écrit 01100011.',
      'Les octets C3 et A9 représentent ensemble la lettre é en UTF-8. Si un logiciel enregistre le texte avec un autre encodage, les octets peuvent changer alors que l’affichage reste identique.',
      'Cette distinction explique beaucoup de vérifications qui échouent. Un caractère accentué peut même être représenté en Unicode par une seule lettre ou par une lettre suivie d’un accent combinant. Pour vérifier un fichier, travaillez sur ses octets originaux.',
    ],
  ),
  unit(
    'Encoder, hacher ou chiffrer ?',
    'Ces trois opérations peuvent produire du texte difficile à lire. Leur apparence ne permet pas de savoir quelle protection elles apportent.',
    [
      [
        'Encoder',
        'Changer la représentation pour faciliter le transport. Toute personne qui connaît le format peut décoder.',
      ],
      [
        'Hacher',
        'Calculer une empreinte pour comparer des données. La fonction ne fournit pas de procédure de restitution du texte.',
      ],
      ['Chiffrer', 'Rendre le contenu confidentiel et permettre sa restitution avec la clé appropriée.'],
    ],
    [
      'Le texte « abc »',
      ['Octets     61 62 63', 'Base64     YWJj', 'SHA-256    ba7816bf…15ad'],
      'Le Base64 se décode directement. Pour vérifier une empreinte, on refait le calcul.',
    ],
    [
      'Base64 transforme des octets en caractères compatibles avec des systèmes qui transportent du texte. Un courrier électronique peut ainsi contenir une pièce jointe. Aucune clé secrète n’intervient.',
      'Pour envoyer une photo confidentielle dans un format textuel, on peut d’abord la chiffrer, puis encoder le résultat en Base64. À la réception, on décode la représentation et on déchiffre les octets obtenus.',
      'La règle de décision est simple. Si le destinataire doit retrouver la photo, une empreinte ne suffit pas. Si le but est de contrôler une copie déjà disponible, on peut comparer son empreinte avec une référence digne de confiance.',
    ],
  ),
  unit(
    'Ce qui doit rester secret',
    'La sécurité dépend aussi de la manière dont les clés sont créées, distribuées et conservées.',
    [
      [
        'Algorithme',
        'Une procédure publique définit le calcul. Deux logiciels compatibles peuvent appliquer la même procédure.',
      ],
      [
        'Clé',
        'Une valeur choisie pour une opération cryptographique. Certaines clés sont secrètes, d’autres sont destinées à être diffusées.',
      ],
      [
        'Confiance',
        'Avant d’accepter une clé publique ou une empreinte de référence, il faut savoir de qui elle provient.',
      ],
    ],
    [
      'Le dossier de Lina',
      [
        'Public       format et algorithme',
        'À vérifier   clé de l’établissement',
        'À protéger   clé privée de Lina',
      ],
      'Une clé publique peut circuler librement. Son association à une identité doit être vérifiée.',
    ],
    [
      'Connaître la méthode de chiffrement utilisée par la scolarité ne doit pas permettre de lire les notes. L’établissement peut annoncer le nom de l’algorithme et faire examiner sa mise en œuvre. La protection repose notamment sur la maîtrise des clés secrètes.',
      'Une clé aléatoire générée par une bibliothèque cryptographique et une phrase choisie par une personne ne sont pas interchangeables. Un anniversaire peut être écrit sur de nombreux caractères tout en restant prévisible.',
      'Dans toutes les manipulations, utilisez des données fictives. Le navigateur réalise les calculs sur votre appareil. Les simulations représentent des rôles distincts dans une même page et ne constituent pas un service de stockage de secrets.',
    ],
  ),
  unit(
    'Comment fonctionne SHA-256',
    'Une fonction de hachage cryptographique transforme une suite d’octets de taille variable en une empreinte de longueur fixe.',
    [
      [
        'Préparer',
        'SHA-256 complète le message en tenant compte de sa longueur pour obtenir des blocs de 512 bits.',
      ],
      [
        'Traiter',
        'Chaque bloc fait évoluer un état interne. Le calcul du bloc suivant réutilise cet état.',
      ],
      ['Restituer', 'L’état final fournit 256 bits, soit 32 octets ou 64 chiffres hexadécimaux.'],
    ],
    [
      'SHA-256 du texte « abc »',
      ['ba7816bf8f01cfea', '414140de5dae2223', 'b00361a396177a9c', 'b410ff61f20015ad'],
      'Les quatre lignes se lisent à la suite. Le texte d’entrée ne contient aucun saut de ligne.',
    ],
    [
      'Dans SHA-256, SHA signifie Secure Hash Algorithm et 256 indique le nombre de bits du résultat. Le calcul est déterministe. Deux logiciels qui traitent exactement les mêmes octets avec SHA-256 obtiennent exactement la même empreinte.',
      'Pour comprendre le découpage, prenons les trois octets de « abc ». Le message contient 24 bits. Le calcul ajoute un bit à 1, puis 423 bits à 0 et enfin un champ de 64 bits qui représente la longueur initiale. On obtient un seul bloc de 512 bits. La bibliothèque effectue ces opérations automatiquement.',
      'La sortie ne grandit pas avec le fichier. Un PDF de dix pages produit lui aussi 32 octets. Les empreintes sont donc faciles à publier et à comparer, mais elles ne peuvent pas conserver toute l’information contenue dans des documents arbitrairement longs.',
    ],
  ),
  unit(
    'Une empreinte ne se déchiffre pas',
    'Une empreinte résume un contenu. Elle ne contient ni clé de déchiffrement ni copie réversible du message.',
    [
      [
        'Préimage',
        'À partir d’une empreinte donnée, il doit être difficile de retrouver un message qui la produit.',
      ],
      [
        'Seconde préimage',
        'À partir d’un fichier fixé, il doit être difficile d’en trouver un autre qui donne la même empreinte.',
      ],
      ['Collision', 'Deux messages distincts qui produisent la même empreinte forment une collision.'],
    ],
    [
      'Ce que prouve la comparaison',
      [
        'Empreintes différentes',
        '→ contenus différents',
        'Empreintes identiques',
        '→ très forte présomption d’égalité',
      ],
      'Pour une égalité absolue entre deux fichiers disponibles, comparez leurs octets.',
    ],
    [
      'Une fonction dont la sortie est de taille fixe offre un nombre fini de résultats. Il existe davantage de messages possibles que de résultats. Certains messages distincts ont donc nécessairement une empreinte commune.',
      'Les trois propriétés décrivent des points de départ différents. Pour la préimage, seule la valeur cible est fixée. Pour la seconde préimage, un document est imposé. Dans une collision, aucun des deux documents n’est imposé au départ.',
      'Une autre limite concerne les données prévisibles. Une note entre 0 et 20 contient peu de possibilités. Même une empreinte très longue ne rend pas cette note confidentielle. Pour protéger la vie privée de Lina, il faut chiffrer le relevé.',
    ],
  ),
  unit(
    'Un seul bit change, et après ?',
    'L’effet avalanche décrit la diffusion d’une petite modification de l’entrée dans de nombreux bits du résultat.',
    [
      [
        'Isoler le changement',
        'Les caractères A et @ occupent chacun un octet. Seul leur dernier bit diffère.',
      ],
      [
        'Comparer les sorties',
        'On aligne les deux empreintes sur 256 positions et on compte les bits différents.',
      ],
      [
        'Lire la mesure',
        'La distance de Hamming est le nombre de positions différentes. Elle ne mesure pas la ressemblance des textes.',
      ],
    ],
    [
      'Exemple vérifiable',
      ['A     01000001', '@     01000000', '136 bits sur 256', '53,1 % de différences'],
      'Sur cet exemple précis, 120 bits restent identiques.',
    ],
    [
      'Comparer visuellement des chaînes hexadécimales est trompeur. Le chiffre 7 correspond à 0111 et le chiffre 8 à 1000. Le remplacement d’un seul chiffre affiché peut donc modifier quatre bits.',
      'Dans la simulation, chaque case représente une position binaire. Si les deux empreintes ont la même valeur à cette position, la case reste claire. Sinon elle se colore. Le pourcentage correspond au nombre de cases colorées divisé par 256.',
      'On s’attend à observer environ la moitié des bits modifiés en moyenne sur de nombreux exemples. Le résultat d’une paire particulière varie. Il n’existe pas de seuil à atteindre pour déclarer deux documents proches ou éloignés.',
    ],
  ),
  demo(
    'avalanche',
    'Voir l’effet avalanche',
    'Inversez un bit ou comparez deux textes. La grille représente les 256 positions de leurs empreintes SHA-256.',
    [
      'Dans le premier champ, saisissez la lettre A majuscule seule. Placez le curseur sur le huitième bit. Le dernier chiffre binaire passe de 1 à 0 et le nouvel octet représente le caractère @. La grille doit indiquer 136 différences.',
      'Passez à « Comparer deux textes » et saisissez abc des deux côtés. Les 256 positions coïncident. Ajoutez ensuite une espace à la fin du second texte. Les deux messages ont presque le même aspect, mais l’espace ajoute un octet.',
      'Retenez que le curseur agit sur les octets. Certains changements ne correspondent plus à un caractère UTF-8 valide. La fonction peut quand même traiter la suite d’octets obtenue.',
    ],
  ),
  unit(
    'À quelle empreinte se fier ?',
    'Un éditeur propose un fichier à télécharger et publie sa somme de contrôle SHA-256. Cette valeur ne sert de référence que si son origine est fiable.',
    [
      [
        'Identifier la version',
        'Une mise à jour ou un nouveau format peut expliquer une différence. Vérifiez le nom de la version et l’algorithme annoncé.',
      ],
      [
        'Vérifier la source',
        'Utilisez par exemple un manifeste signé par l’éditeur et vérifiez la signature avec sa clé publique authentifiée.',
      ],
      [
        'Comparer la valeur complète',
        'Les préfixes abrégés sont utiles pour illustrer le cours. Pour décider, comparez les 64 chiffres hexadécimaux.',
      ],
    ],
    [
      'Le piège de la référence',
      ['Fichier reçu       B', 'Empreinte reçue    SHA-256(B)', 'Comparaison        conforme'],
      'Si les deux éléments ont été remplacés ensemble, leur cohérence ne prouve pas leur origine.',
    ],
    [
      'Une somme de contrôle aide à détecter une erreur de copie. Pour une modification intentionnelle, la provenance de la valeur de référence devient essentielle. Si une même personne peut remplacer le document et sa référence, elle peut rendre le nouvel ensemble cohérent.',
      'Un manifeste est un fichier qui associe des noms ou des versions à leurs empreintes. Une signature vérifiable permet de contrôler le manifeste avant de l’utiliser. La clé de vérification elle-même doit provenir d’une source authentifiée.',
      'Lorsque les valeurs divergent, interrompez l’utilisation du fichier. Contrôlez la version, récupérez une nouvelle copie depuis la source officielle et recommencez. Une différence établit un écart de contenu sans en donner la cause.',
    ],
  ),
  demo(
    'files',
    'Comparer deux fichiers',
    'Les deux relevés de démonstration ont la même taille. Vérifiez ce que change le remplacement de 12/20 par 17/20.',
    [
      'Regardez les deux tailles. Le remplacement d’un chiffre par un autre conserve la longueur du fichier. Pourtant les empreintes diffèrent. Le nombre d’octets ne suffit donc pas pour vérifier l’intégrité.',
      'Cliquez sur « Copier l’original ». Les deux contenus deviennent identiques et la comparaison réussit. Avec deux copies locales du même document, changez uniquement le nom de l’une des copies et recommencez.',
      'Le nom d’un fichier appartient à son environnement. Les métadonnées enregistrées à l’intérieur d’un PDF ou d’une image font en revanche partie des octets hachés. Deux PDF visuellement identiques peuvent ainsi produire deux empreintes différentes.',
    ],
  ),
  unit(
    'Comment vérifier un mot de passe',
    'Pour ouvrir une session, un service doit vérifier le secret présenté par l’utilisateur. Il n’a normalement aucune raison de conserver une copie lisible.',
    [
      [
        'À l’inscription',
        'Un sel aléatoire propre au compte est associé au mot de passe. Une fonction spécialisée comme Argon2id produit une valeur de vérification.',
      ],
      [
        'En base de données',
        'Le service conserve le sel, les paramètres et le résultat. Le sel peut être public.',
      ],
      [
        'À la connexion',
        'La bibliothèque réutilise les paramètres enregistrés et le sel pour vérifier la nouvelle saisie.',
      ],
    ],
    [
      'Deux comptes, un même secret',
      ['Compte A   sel A → valeur A', 'Compte B   sel B → valeur B'],
      'Les deux sels différents font varier les valeurs enregistrées pour un même mot de passe.',
    ],
    [
      'SHA-256 est conçu pour traiter efficacement des données. Pour un mot de passe, on recherche au contraire un coût contrôlé en temps et en mémoire pour chaque vérification. Argon2id répond à ce besoin. Utilisez la fonction de gestion des mots de passe du cadre logiciel ou une bibliothèque reconnue.',
      'Un nouveau sel est généré quand on enregistre un nouveau mot de passe. Lors de la vérification, il faut reprendre le sel enregistré. Générer un sel différent à chaque connexion empêcherait de reproduire le résultat attendu.',
      'Cette architecture explique pourquoi un service peut remplacer un mot de passe oublié après vérification de l’identité, sans retrouver l’ancien. Elle ne protège pas à elle seule la transmission du mot de passe, qui nécessite aussi un canal sécurisé.',
    ],
  ),
  unit(
    'Authentifier avec un secret partagé',
    'Une application et un serveur qui possèdent déjà un secret commun peuvent utiliser HMAC pour vérifier un message.',
    [
      [
        'Calculer',
        'L’émetteur applique HMAC au message avec la clé partagée. Le résultat est un code d’authentification.',
      ],
      [
        'Transmettre',
        'Le message et le code peuvent voyager ensemble. La clé reste chez les deux partenaires.',
      ],
      [
        'Vérifier',
        'Le destinataire utilise la même clé et les octets reçus. Il rejette le message si le contrôle échoue.',
      ],
    ],
    [
      'HMAC et SHA-256',
      ['Message    « Dossier 42 validé »', 'Calcul     HMAC-SHA-256(K, M)', 'Envoi      message + code'],
      'Le texte reste lisible. Le code permet de détecter une modification sans la clé.',
    ],
    [
      'Supposons qu’un service notifie un autre service qu’un dossier est validé. Une empreinte publique seule ne permettrait pas de reconnaître un émetteur autorisé. HMAC, un code d’authentification fondé sur une fonction de hachage, utilise un secret que les deux services sont les seuls à connaître.',
      'Le destinataire doit vérifier les octets convenus avec l’émetteur. Si une application reformate un document avant le contrôle, le résultat peut changer. Utilisez les fonctions HMAC et de vérification prévues par une bibliothèque cryptographique.',
      'Chaque détenteur de la clé peut produire un code valide. Une personne extérieure ne peut donc pas s’appuyer sur ce code pour attribuer le message à un détenteur précis. Une signature numérique répond à un autre besoin de vérification.',
    ],
  ),
  unit(
    'Du texte en clair au texte chiffré',
    'Quand le destinataire doit récupérer le contenu, il faut une transformation réversible pour la personne qui détient la bonne clé.',
    [
      [
        'Avant le chiffrement',
        'Le texte en clair désigne les données à protéger, même s’il s’agit d’une photo ou d’un fichier audio.',
      ],
      [
        'Pendant le transport',
        'Le message chiffré peut être enregistré ou transmis. La clé secrète doit rester protégée.',
      ],
      [
        'À la réception',
        'Le destinataire vérifie puis récupère le message avec la clé adaptée au mécanisme utilisé.',
      ],
    ],
    [
      'Chiffrement symétrique',
      ['Alice    + clé K → chiffré', 'Bob      + clé K → message'],
      'Les deux parties utilisent la même clé secrète. Comment l’ont-elles obtenue ?',
    ],
    [
      'La scolarité et Lina pourraient disposer d’une même clé secrète obtenue auparavant par un canal sécurisé. Le chiffrement symétrique fonctionne alors très bien pour un document de grande taille. Le problème pratique devient la distribution de cette clé.',
      'Écrire la clé dans le même courriel que le relevé chiffré exposerait les deux à toute personne capable de lire ce courriel. Pour protéger une clé, il faut tenir compte des personnes qui peuvent accéder au canal, aux sauvegardes et aux appareils.',
      'Le chiffrement protège le contenu jusqu’au point de déchiffrement. Une fois le PDF ouvert, une capture d’écran ou une copie non protégée reste lisible. La protection de l’appareil et le contrôle des accès font donc partie de la solution.',
    ],
  ),
  unit(
    'Ce que fait AES',
    'AES est un algorithme de chiffrement symétrique par blocs. Son nom complet est Advanced Encryption Standard.',
    [
      [
        'La taille du bloc',
        'AES transforme un bloc de 128 bits, soit 16 octets. Cette dimension reste fixe.',
      ],
      [
        'La taille de la clé',
        'AES accepte des clés de 128, 192 ou 256 bits. Le nombre dans AES-256 désigne la clé.',
      ],
      [
        'Le mode d’utilisation',
        'Un mode comme GCM précise comment traiter un message de longueur quelconque dans les limites du mode et en vérifier l’intégrité.',
      ],
    ],
    [
      'Trois fois le nombre 256',
      [
        'SHA-256     empreinte de 32 octets',
        'AES-256     clé de 32 octets',
        'Bloc AES    toujours 16 octets',
      ],
      'Une clé AES-256 ne limite pas le document à 32 octets.',
    ],
    [
      'AES applique une succession de transformations réversibles à un bloc. Certaines remplacent des valeurs, d’autres réorganisent ou mélangent les octets. Chaque tour utilise aussi du matériel dérivé de la clé. La bibliothèque prend en charge l’ensemble des tours.',
      'Pour protéger une vidéo ou un PDF, il faut organiser de nombreux blocs. Le mode GCM (Galois/Counter Mode) utilise un compteur et AES pour produire une suite d’octets combinée avec le message. Il calcule également une étiquette d’authentification.',
      'Dans le laboratoire, Web Crypto génère la clé et met en œuvre le mode complet. Un utilisateur n’a pas à découper manuellement le document ni à compléter le dernier bloc. La partie chiffrée a la même longueur que le texte clair.',
    ],
  ),
  unit(
    'Lire un envoi AES-GCM',
    'Le destinataire reçoit plusieurs éléments. La clé secrète reste séparée de l’envoi.',
    [
      [
        'Le nonce',
        'Cette valeur, aussi appelée IV dans l’interface de programmation, doit être unique pour chaque chiffrement avec une même clé.',
      ],
      [
        'Le texte chiffré',
        'Il protège le contenu. Dans notre exemple, sa taille donne encore une indication sur la longueur du message.',
      ],
      [
        'L’étiquette',
        'Le destinataire contrôle cette valeur avec sa clé avant d’accepter les données. Une erreur entraîne le rejet de l’ensemble.',
      ],
    ],
    [
      'Pour huit octets de texte',
      [
        'Nonce        12 octets',
        'Chiffré       8 octets',
        'Étiquette    16 octets',
        'Total        36 octets',
      ],
      'Ce total exclut le format de transport et les autres métadonnées.',
    ],
    [
      'Le nonce se transmet avec les données. Il n’a pas à rester secret. La démonstration tire 12 octets aléatoires par envoi. En production, l’application doit assurer l’unicité des nonces pour une clé donnée, y compris après un redémarrage ou entre plusieurs machines.',
      'Le mode GCM accepte également des données associées. On peut par exemple lier le message au numéro de dossier 42 sans chiffrer ce numéro. Le destinataire doit fournir la même valeur pour que la vérification aboutisse.',
      'Un message authentifié peut encore être reçu deux fois. Si une répétition a des conséquences, le protocole doit gérer les doublons, par exemple avec des numéros de séquence authentifiés et un suivi des numéros déjà traités.',
    ],
  ),
  demo(
    'aes',
    'Chiffrer et déchiffrer avec AES-GCM',
    'Chiffrez votre texte deux fois, puis observez le comportement du destinataire si la clé ou le message change.',
    [
      'Entrez abc et cliquez sur « Chiffrer ». Trois octets en clair donnent six chiffres hexadécimaux dans la zone du texte chiffré. Ajoutez le nonce de 12 octets et l’étiquette de 16 octets. L’envoi brut représente 31 octets.',
      'Déchiffrez en mode « Original ». Le résultat est abc. Chiffrez à nouveau sans changer le texte. La clé de cette session est conservée et le nonce change. Les résultats chiffrés diffèrent alors que le message reste identique.',
      'Testez « Autre clé » puis « Bit modifié », en cliquant à chaque fois sur « Déchiffrer ». Les deux essais échouent. Un refus établit que l’ensemble ne peut pas être authentifié avec ces paramètres. Il ne permet pas à lui seul de distinguer une erreur de clé d’une altération.',
    ],
  ),
  unit(
    'Quelle clé appartient à qui ?',
    'Lina peut recevoir un document confidentiel sans avoir partagé au préalable une clé secrète avec la scolarité.',
    [
      [
        'Une paire de clés',
        'Lina possède une clé privée qu’elle protège et une clé publique qu’elle peut communiquer.',
      ],
      [
        'Une identité à vérifier',
        'La scolarité vérifie que la clé publique appartient à Lina, par exemple auprès de l’annuaire authentifié de la faculté.',
      ],
      [
        'Deux rôles complémentaires',
        'La partie publique sert ici à protéger la clé de session. La partie privée correspondante permet de la récupérer.',
      ],
    ],
    [
      'Pour écrire à Lina',
      ['Émetteur       scolarité', 'Clé utilisée   publique de Lina', 'Ouverture      privée de Lina'],
      'Pour chiffrer à destination de Lina, utilisez sa clé publique de chiffrement.',
    ],
    [
      'La cryptographie asymétrique utilise deux clés liées mathématiquement. Dans notre exemple de chiffrement, quiconque possède la clé publique de Lina peut produire un envoi qui lui est destiné. Lina est la seule personne censée disposer de la clé privée correspondante.',
      'Si la scolarité chiffre avec la clé publique d’une autre personne, cette autre personne pourra ouvrir l’envoi. La qualité des algorithmes ne corrige pas une mauvaise association entre une clé et son propriétaire.',
      'Un certificat peut associer une identité à une clé publique. L’application doit vérifier la chaîne de confiance, l’identité attendue, les usages autorisés et la validité du certificat selon sa politique. Une empreinte de clé comparée sur un canal indépendant est une autre méthode dans certains contextes.',
    ],
  ),
  unit(
    'Combiner RSA-OAEP et AES-GCM',
    'Le chiffrement hybride répartit le travail entre un mécanisme adapté au document et un mécanisme adapté à la petite clé qui le protège.',
    [
      [
        'Générer',
        'Alice crée une clé de session AES aléatoire pour cet envoi et chiffre le document avec AES-GCM.',
      ],
      [
        'Protéger la clé',
        'RSA-OAEP utilise la clé publique de Bob pour chiffrer la clé de session. La taille des données que RSA-OAEP accepte est limitée.',
      ],
      [
        'Ouvrir',
        'Bob utilise sa clé privée pour récupérer la clé AES. Il peut alors vérifier et déchiffrer le document.',
      ],
    ],
    [
      'Ce qui circule',
      ['Clé AES protégée par RSA-OAEP', 'Nonce + texte chiffré + étiquette'],
      'La clé privée de Bob reste sur son appareil. La clé AES ne voyage jamais en clair.',
    ],
    [
      'OAEP introduit de l’aléa lors de la préparation de petites données pour le chiffrement RSA. Dans cette présentation, elles correspondent aux 32 octets de la clé AES. La clé RSA de démonstration utilise un module de 2 048 bits et SHA-256 pour OAEP.',
      'Le bloc RSA transmis occupe ici 256 octets, quelle que soit la taille du document traité par AES. Pour un document de 1 024 octets, le total simplifié est de 256 + 12 + 1 024 + 16, soit 1 308 octets avant tout en-tête.',
      'Cette enveloppe pédagogique explique la répartition des rôles. Pour une application réelle, utilisez un protocole ou un format éprouvé qui définit les paramètres, la vérification des clés, la gestion des erreurs et les métadonnées.',
    ],
  ),
  demo(
    'hybrid',
    'Envoyer un message à Bob',
    'Alice et Bob sont représentés dans le même navigateur. Suivez les quatre étapes pour observer le rôle de chaque clé.',
    [
      'Écrivez un message fictif puis créez les clés. Deux éléments appartiennent à Bob, sa clé publique et sa clé privée. Alice crée séparément une clé AES temporaire. La simulation suppose que la clé publique de Bob a déjà été vérifiée.',
      'Cliquez sur « Chiffrer le texte », puis sur « Protéger la clé ». Le premier résultat dépend de la longueur de votre message. Le second représente la clé AES protégée par RSA. Relancez avec un texte plus long pour constater la différence.',
      'Une fois l’envoi ouvert, comparez le message reçu avec le texte initial. Le succès démontre que Bob a récupéré une clé qui permet de vérifier et de lire l’envoi. Il faut une autre preuve pour établir que le message vient bien d’Alice.',
    ],
  ),
  unit(
    'Prouver l’origine par une signature',
    'La signature numérique permet à des destinataires différents de vérifier un document sans leur donner le pouvoir de signer à la place de son auteur.',
    [
      [
        'Signer',
        'La scolarité utilise sa clé privée de signature pour produire une signature liée aux octets du relevé.',
      ],
      [
        'Vérifier',
        'Lina utilise la clé publique authentifiée de la scolarité pour vérifier ensemble le relevé et sa signature.',
      ],
      [
        'Interpréter',
        'Une signature valide relie le contenu à la clé de signature. La confiance dans l’identité dépend de la vérification de cette clé.',
      ],
    ],
    [
      'Deux usages, deux directions',
      [
        'Confidentialité → clé publique de Lina',
        'Signature → clé privée de la scolarité',
        'Vérification → clé publique de la scolarité',
      ],
      'On utilise des clés et des algorithmes adaptés à chaque usage.',
    ],
    [
      'Une signature numérique est un calcul spécifique au mécanisme choisi. Par exemple, RSA-PSS est un schéma de signature et RSA-OAEP un schéma de chiffrement. La signature possède ses propres opérations de création et de vérification.',
      'Ajoutez une note au fichier signé et la signature d’origine ne correspondra plus aux octets modifiés. En revanche, renommer le fichier sur le disque ne modifie pas les octets, sauf si le nom fait lui-même partie des données signées.',
      'La signature ne cache pas les notes. Elle ne garantit pas non plus que la scolarité a saisi la bonne note. Un document authentique peut contenir une erreur. Le contrôle cryptographique et la validation administrative ont des objectifs différents.',
    ],
  ),
  unit(
    'Protéger les clés dans la durée',
    'Un document chiffré reste utile si la bonne personne peut encore le lire au moment voulu.',
    [
      [
        'Créer et séparer',
        'Générez les clés avec une source cryptographique. Séparez les clés de chiffrement et de signature.',
      ],
      [
        'Conserver',
        'Réservez l’accès aux personnes et services autorisés. Préparez une récupération protégée pour les données à conserver.',
      ],
      [
        'Renouveler',
        'Identifiez la clé utilisée par chaque envoi et prévoyez comment la remplacer après une expiration ou un incident.',
      ],
    ],
    [
      'Incident à la faculté',
      ['Anciennes archives → clé K1', 'Nouveaux dossiers → clé K2', 'Transition → suivi par version'],
      'Effacer K1 trop tôt peut rendre les anciennes archives illisibles.',
    ],
    [
      'Une clé secrète placée dans le même dépôt de code public que l’application perd son caractère secret. Utilisez un gestionnaire de clés ou de secrets adapté à l’environnement, avec une politique d’accès et une journalisation qui n’expose pas la valeur des clés.',
      'Une rotation planifiée consiste à utiliser une nouvelle clé pour les futures opérations. Les données existantes exigent une stratégie de migration ou un accès contrôlé à la clé historique. Une sauvegarde protégée n’est utile que si sa restauration est testée.',
      'En cas de compromission, arrêtez l’utilisation de la clé concernée et appliquez la procédure de réponse aux incidents. Il faut évaluer les accès passés et les documents concernés. Une nouvelle clé protège les opérations futures sans effacer les conséquences d’une fuite antérieure.',
    ],
  ),
  {
    title: 'Choisir le bon mécanisme',
    intro: 'Commencez par formuler le besoin. Le même document peut nécessiter plusieurs protections.',
    table: true,
    reading: [
      'Si le destinataire possède déjà deux copies et souhaite les comparer, une empreinte peut suffire. Si la référence provient d’un tiers, vérifiez comment vous lui faites confiance. Si la source doit être vérifiable par plusieurs lecteurs indépendants, envisagez une signature.',
      'Pour le chiffrement, demandez ensuite qui possède déjà une clé secrète commune. Si aucune clé n’est partagée, un protocole de distribution des clés est nécessaire. Pour les mots de passe, le service a besoin de vérifier une saisie, sans récupérer la valeur initiale.',
    ],
  },
  unit(
    'Le relevé de Lina, de bout en bout',
    'Rassemblons les mécanismes dans une solution pédagogique qui protège le document et permet à Lina de vérifier son origine.',
    [
      [
        'À la scolarité',
        'Le service valide le PDF, le signe avec sa clé de signature et vérifie la clé publique de chiffrement de Lina.',
      ],
      [
        'Pendant l’envoi',
        'Le PDF et la signature sont chiffrés avec AES-GCM. La clé de session est protégée pour Lina.',
      ],
      [
        'Chez Lina',
        'Lina récupère la clé de session, vérifie et déchiffre le contenu, puis contrôle la signature avec la clé publique de la scolarité.',
      ],
    ],
    [
      'Trois motifs de refus',
      [
        'Clé de Lina non vérifiée → suspendre',
        'Étiquette invalide → rejeter',
        'Signature invalide → ne pas valider',
      ],
      'Une ouverture réussie ne dispense pas de la vérification de l’émetteur.',
    ],
    [
      'Avant l’envoi, la scolarité inclut dans les données signées l’identité de Lina, le semestre et la version du relevé. Sans ces informations, un document authentique mais ancien pourrait être présenté pour la mauvaise période.',
      'Lina vérifie le contenu après les contrôles cryptographiques. Le nom, la promotion et la période correspondent-ils à sa demande ? Une réédition doit-elle remplacer cette version ? Ces vérifications restent nécessaires même lorsque les signatures sont valides.',
      'Dans un service réel, un portail authentifié et une connexion sécurisée peuvent prendre en charge une partie de ces garanties. Cet exemple décompose les responsabilités des mécanismes pour apprendre à les reconnaître.',
    ],
  ),
  {
    title: 'Les mots à retenir',
    intro:
      'Les mêmes unités apparaissent souvent dans plusieurs mécanismes. C’est leur rôle qui permet de les distinguer.',
    glossary: true,
  },
  {
    title: 'Références et pistes de lecture',
    intro:
      'Retrouvez les spécifications des calculs et les recommandations pratiques utilisées dans ce cours.',
    refs: true,
  },
]
export const decisions = [
  ['Comparer une copie', 'SHA-256', 'Empreinte de référence fiable'],
  ['Vérifier un mot de passe', 'Argon2id', 'Sel et paramètres enregistrés'],
  ['Protéger un message', 'AES-GCM', 'Clé secrète et nonce unique'],
  ['Protéger une clé de session', 'RSA-OAEP dans cet exemple', 'Clé publique du destinataire vérifiée'],
  ['Authentifier entre partenaires', 'HMAC', 'Secret partagé'],
  ['Vérifier une signature', 'Signature numérique', 'Clé publique authentifiée du signataire'],
]
export const vocabulary = [
  ['Empreinte', 'Résumé de taille fixe calculé à partir des octets d’un message.'],
  ['Encodage', 'Règle de représentation réversible, par exemple Base64.'],
  ['Sel', 'Valeur aléatoire enregistrée avec le résultat de la fonction de mot de passe.'],
  ['Nonce', 'Valeur qui doit être unique pour chaque chiffrement avec une même clé AES-GCM.'],
  ['Étiquette', 'Valeur utilisée pour vérifier l’intégrité et l’authenticité des données protégées.'],
  ['Clé de session', 'Clé symétrique temporaire qui protège les données d’un échange.'],
  ['Clé privée', 'Partie confidentielle d’une paire asymétrique, détenue par son propriétaire.'],
  ['Clé publique', 'Partie diffusée de la paire. Il faut vérifier à quelle identité elle appartient.'],
]
export const exercises = [
  [
    'Un relevé est envoyé en Base64. Une personne qui reçoit le message peut-elle retrouver les notes ? Comment protéger son contenu ?',
    'Oui. Base64 se décode sans secret. Pour rendre les notes confidentielles, utilisez un chiffrement authentifié et assurez-vous que la clé de déchiffrement reste accessible aux seuls destinataires autorisés.',
  ],
  [
    'Deux étudiants hachent « abc ». Le premier obtient ba7816bf… et le second edeaaff3… avec SHA-256. Quelle différence simple pourraient-ils vérifier ?',
    'Le premier a traité les trois octets 61 62 63. Le second résultat correspond à ces trois octets suivis du saut de ligne 0A. Vérifiez les octets et l’encodage avant de soupçonner une erreur du logiciel.',
  ],
  [
    'Un fichier et son empreinte arrivent dans le même courriel d’origine inconnue. Les empreintes correspondent. Peut-on attribuer ce fichier à l’éditeur ?',
    'Non. Un expéditeur peut calculer l’empreinte du fichier qu’il transmet. Il faut une référence authentifiée indépendamment ou une signature vérifiée avec la clé publique de l’éditeur.',
  ],
  [
    'Avec les paramètres de la simulation, quelle taille occupe un message de 20 octets après chiffrement ? Que faire si l’étiquette échoue ?',
    'Le texte chiffré occupe 20 octets. On ajoute 12 octets de nonce et 16 octets d’étiquette, soit 48 octets avant en-têtes. En cas d’échec, rejetez le message sans exploiter de texte en clair.',
  ],
  [
    'Lina peut ouvrir un fichier destiné à sa clé publique. Est-ce une preuve que la scolarité l’a créé ?',
    'Non. Toute personne disposant de la clé publique de Lina peut produire un envoi pour elle. Lina doit vérifier une signature avec la clé publique authentifiée de la scolarité.',
  ],
  [
    'Un hôpital transmet un rapport confidentiel à une patiente. Une seconde clinique doit pouvoir vérifier l’auteur du rapport. Décrivez les protections à appliquer.',
    'L’hôpital signe le rapport et les informations de contexte avec sa clé privée de signature. Un canal ou une enveloppe chiffrée protège la remise à la patiente. Si elle autorise la transmission à la seconde clinique, celle-ci reçoit une copie du rapport signé par un moyen confidentiel et vérifie la signature avec la clé publique authentifiée de l’hôpital.',
  ],
]
