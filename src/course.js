const lesson = (section, title, intro, rows, visual) => ({ section, title, intro, rows, visual })
const lab = (n, title, intro, id) => ({ section: 'Simulation 0' + n, title, intro, lab: id })
export const slides = [
  lesson(
    'Introduction',
    'Un document, deux besoins',
    'Vous envoyez un relevé de notes à un étudiant. Qui peut le lire et comment vérifier son contenu ?',
    [
      [
        'Confidentialité',
        'Seul le destinataire prévu doit pouvoir lire le relevé. Le chiffrement transforme le document en données illisibles sans la clé.',
      ],
      [
        'Intégrité',
        'Une note passe de 12 à 17. Une comparaison avec une empreinte de confiance permet de détecter la modification.',
      ],
      [
        'Authenticité',
        'Pour identifier le service qui a émis le document, il faut aussi une preuve d’origine, par exemple une signature numérique.',
      ],
    ],
    'split',
  ),
  lesson(
    'Hachage',
    'Du message à l’empreinte',
    'SHA-256 produit toujours 256 bits, quelle que soit la taille du message.',
    [
      [
        'Des octets en entrée',
        'Un caractère peut occuper plusieurs octets. Une espace ou un retour à la ligne change également la suite d’octets.',
      ],
      [
        'Une sortie de taille fixe',
        'L’empreinte contient 32 octets. Deux chiffres hexadécimaux représentent un octet, soit 64 chiffres au total.',
      ],
      [
        'Un résultat reproductible',
        'Les mêmes octets donnent toujours la même empreinte avec le même algorithme. Aucun secret n’est requis.',
      ],
    ],
    'digest',
  ),
  lesson(
    'Hachage',
    'Pourquoi une petite modification se voit',
    'Un seul bit différent à l’entrée peut changer une grande partie de l’empreinte.',
    [
      [
        'Effet avalanche',
        'Sur de nombreuses entrées, on s’attend à ce qu’environ la moitié des bits de sortie changent. La proportion varie selon le message.',
      ],
      [
        'Résistance à la préimage',
        'À partir d’une empreinte, retrouver une entrée qui la produit doit être difficile. Un message très prévisible reste facile à deviner.',
      ],
      [
        'Résistance aux collisions',
        'Des entrées différentes peuvent avoir la même empreinte. Trouver une telle paire doit être hors de portée en pratique.',
      ],
    ],
    'change',
  ),
  lab(
    1,
    'Observer l’effet avalanche',
    'Modifiez le texte ou inversez un bit pour visualiser les différences entre deux empreintes SHA-256.',
    'avalanche',
  ),
  lesson(
    'Intégrité',
    'Vérifier un fichier téléchargé',
    'Un éditeur publie son application et une empreinte SHA-256 de référence.',
    [
      [
        'Obtenir la référence',
        'Récupérez l’empreinte depuis une source authentifiée, par exemple un manifeste signé par l’éditeur.',
      ],
      [
        'Calculer localement',
        'Le navigateur lit les octets du fichier. Renommer le fichier seul laisse son contenu intact.',
      ],
      [
        'Interpréter le résultat',
        'Des empreintes différentes signalent des contenus différents. Si un tiers remplace le fichier et la référence, ce contrôle seul ne suffit plus.',
      ],
    ],
    'files',
  ),
  lab(
    2,
    'Comparer deux fichiers',
    'Essayez les fichiers de démonstration ou sélectionnez deux fichiers sur votre appareil. Le calcul reste local.',
    'files',
  ),
  lesson(
    'Authentification',
    'Comment protéger un mot de passe',
    'Le serveur doit pouvoir vérifier une tentative de connexion sans conserver le mot de passe en clair.',
    [
      [
        'Un sel propre à chaque compte',
        'À l’inscription, le serveur génère un sel aléatoire. Deux utilisateurs qui choisissent le même mot de passe obtiennent alors des résultats différents.',
      ],
      [
        'Une fonction dédiée',
        'Argon2id demande du temps et de la mémoire à chaque calcul. SHA-256 seul est trop rapide pour cet usage.',
      ],
      [
        'Une nouvelle vérification',
        'Le serveur conserve le sel, les paramètres et le résultat. À la connexion, il recalcule la valeur et la compare à celle du compte.',
      ],
    ],
    'salt',
  ),
  lesson(
    'Chiffrement',
    'Chiffrer avec une clé secrète',
    'Avec le chiffrement symétrique, les deux parties doivent disposer de la même clé secrète.',
    [
      [
        'Le message en clair',
        'Alice prépare un document et choisit une clé AES secrète. Le nombre 256 dans AES-256 indique ici la taille de la clé.',
      ],
      [
        'Le message chiffré',
        'Le mode GCM utilise aussi une valeur unique appelée nonce. On peut transmettre ce nonce avec le texte chiffré.',
      ],
      [
        'Le destinataire',
        'Bob utilise la clé partagée pour contrôler l’intégrité et retrouver le document. La clé doit rester confidentielle.',
      ],
    ],
    'symmetric',
  ),
  lesson(
    'Chiffrement',
    'AES-GCM protège aussi l’intégrité',
    'GCM ajoute une étiquette d’authentification au texte chiffré. Le destinataire la vérifie avant d’utiliser le message.',
    [
      [
        'Un nonce unique',
        'Ne réutilisez jamais le même nonce avec la même clé. La simulation génère un nonce de 96 bits à chaque envoi.',
      ],
      [
        'Une étiquette de contrôle',
        'La simulation utilise une étiquette de 128 bits. Elle permet de détecter une altération du message protégé.',
      ],
      [
        'Un échec sans texte en clair',
        'Si la clé est incorrecte ou si un bit du message protégé change, la vérification échoue et le navigateur rejette le message.',
      ],
    ],
    'gcm',
  ),
  lab(
    3,
    'Chiffrer et déchiffrer avec AES-GCM',
    'Écrivez un message, chiffrez-le, puis essayez de le déchiffrer avec une autre clé ou après modification.',
    'aes',
  ),
  lesson(
    'Clés publiques',
    'Une paire de clés pour chaque destinataire',
    'Le chiffrement asymétrique sépare la clé que l’on diffuse de celle que l’on garde secrète.',
    [
      [
        'La clé publique de Bob',
        'Alice obtient la clé publique de Bob et vérifie qu’elle lui appartient réellement.',
      ],
      [
        'Une clé de session protégée',
        'Alice chiffre une petite clé AES avec la clé publique de Bob grâce à RSA-OAEP. AES-GCM chiffre le document.',
      ],
      [
        'La clé privée de Bob',
        'Bob récupère la clé AES avec sa clé privée et déchiffre le document. Sa clé privée reste sur son appareil.',
      ],
    ],
    'hybrid',
  ),
  lab(
    4,
    'Envoyer un message à Bob',
    'Suivez le chiffrement hybride étape par étape. RSA-OAEP protège la clé AES et AES-GCM protège le message.',
    'hybrid',
  ),
  lesson(
    'Authentification',
    'Qui a envoyé ce document ?',
    'Une empreinte seule ne prouve pas l’origine du document. Deux mécanismes permettent de vérifier cette origine.',
    [
      [
        'HMAC et secret partagé',
        'Avec HMAC, les parties possédant le secret peuvent produire et vérifier un code d’authentification du message.',
      ],
      [
        'Signature numérique',
        'L’émetteur signe avec sa clé privée. Les destinataires vérifient la signature avec la clé publique authentifiée de l’émetteur.',
      ],
      [
        'Une fonction distincte',
        'Un document signé peut rester lisible par tous. Si son contenu est confidentiel, il faut également le chiffrer.',
      ],
    ],
    'sign',
  ),
  {
    section: 'Synthèse',
    title: 'Hachage ou chiffrement ?',
    intro: 'Le choix dépend de ce que vous souhaitez faire avec les données une fois transformées.',
    table: true,
  },
  {
    section: 'Références',
    title: 'Pour approfondir',
    intro: 'Consultez les spécifications des mécanismes utilisés dans le cours et les simulations.',
    refs: true,
  },
  lesson(
    'Conclusion',
    'Merci pour votre attention',
    'Pour envoyer le relevé de notes, il faut protéger son contenu et permettre à l’étudiant de vérifier son origine.',
    [
      [
        'Calculer une empreinte',
        'SHA-256 permet de comparer des contenus à partir d’une référence de confiance.',
      ],
      [
        'Protéger le document',
        'AES-GCM chiffre le contenu et détecte les altérations. La clé de session peut être protégée avec la clé publique du destinataire.',
      ],
      [
        'Vérifier l’origine',
        'La signature de l’établissement permet à l’étudiant de vérifier l’origine du relevé avec la clé publique de l’établissement.',
      ],
    ],
    'split',
  ),
]
export const comparison = [
  ['Objectif', 'Comparer des contenus', 'Protéger le contenu et son intégrité'],
  ['Clé secrète', 'Aucune', 'Oui, partagée entre les parties'],
  ['Sortie', 'Empreinte de 32 octets', 'Texte chiffré et étiquette, avec nonce à transmettre'],
  ['Même entrée', 'Même empreinte', 'Résultat différent avec un nouveau nonce'],
  ['Récupération du texte', 'Aucune opération inverse', 'Déchiffrement avec la bonne clé'],
  ['Exemple', 'Vérifier un téléchargement', 'Envoyer un document confidentiel'],
]
export const references = [
  ['FIPS 180-4', 'SHA-256', 'Fonctions de hachage', 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final'],
  ['FIPS 197', 'AES', 'Chiffrement symétrique', 'https://csrc.nist.gov/pubs/fips/197/final'],
  ['SP 800-38D', 'Mode GCM', 'Chiffrement authentifié', 'https://csrc.nist.gov/pubs/sp/800/38/d/final'],
  ['RFC 5116', 'AEAD', 'Nonces et authentification'],
  ['RFC 8017', 'RSA-OAEP', 'Chiffrement à clé publique'],
  ['RFC 9106', 'Argon2id', 'Protection des mots de passe'],
  ['RFC 2104', 'HMAC', 'Authentification de messages'],
  ['W3C', 'Web Crypto', 'Calculs dans le navigateur', 'https://www.w3.org/TR/webcrypto/'],
].map(([id, title, info, url]) => [
  id,
  title,
  info,
  url || 'https://www.rfc-editor.org/rfc/rfc' + id.slice(4) + '.html',
])
