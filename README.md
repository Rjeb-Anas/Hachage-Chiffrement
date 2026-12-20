# Hachage et chiffrement

[Ouvrir la présentation](https://rjeb-anas.github.io/Hachage-Chiffrement/)

Ce cours en français suit un exemple concret. Comment transmettre un relevé de notes, vérifier que son contenu est intact et identifier son émetteur ? Les 25 diapositives et les 6 chapitres couvrent le hachage, le chiffrement symétrique et asymétrique, les mots de passe, les signatures et les codes d’authentification.

## Étudier le cours

[Lire le premier chapitre](https://rjeb-anas.github.io/Hachage-Chiffrement/#lire-1) · [Télécharger le cours en PDF](https://rjeb-anas.github.io/Hachage-Chiffrement/Cours-Hachage-Chiffrement.pdf)

Chaque chapitre se termine par un exercice à réponse libre. Essayez d’expliquer votre choix avant d’ouvrir le corrigé. Le mode lecture donne les explications complètes et le mode présentation affiche une synthèse de la leçon en cours.

1. [Les bases](https://rjeb-anas.github.io/Hachage-Chiffrement/#lire-1) — confidentialité, intégrité, authenticité et encodage.
2. [Le hachage](https://rjeb-anas.github.io/Hachage-Chiffrement/#lire-5) — SHA-256, préimage, collision et effet avalanche.
3. [L’intégrité](https://rjeb-anas.github.io/Hachage-Chiffrement/#lire-9) — références fiables, mots de passe et HMAC.
4. [Le chiffrement](https://rjeb-anas.github.io/Hachage-Chiffrement/#lire-13) — clés secrètes, AES et chiffrement authentifié.
5. [Les clés publiques](https://rjeb-anas.github.io/Hachage-Chiffrement/#lire-17) — RSA-OAEP, chiffrement hybride et signature.
6. [La mise en pratique](https://rjeb-anas.github.io/Hachage-Chiffrement/#lire-21) — gestion des clés, choix du mécanisme, étude de cas, glossaire et références.

## Quatre simulations interactives

| Diapositive | Manipulation |
| --- | --- |
| [08 · Effet avalanche](https://rjeb-anas.github.io/Hachage-Chiffrement/#diapo-8) | Modifiez un seul bit avec le curseur, puis comparez deux textes identiques. La grille montre les bits différents dans les deux empreintes SHA-256. |
| [10 · Intégrité des fichiers](https://rjeb-anas.github.io/Hachage-Chiffrement/#diapo-10) | Comparez deux relevés dont une note diffère. Copiez l’original pour obtenir le même résultat, puis essayez deux fichiers locaux. |
| [16 · AES-256-GCM](https://rjeb-anas.github.io/Hachage-Chiffrement/#diapo-16) | Chiffrez le même texte deux fois. Observez les nonces, les textes chiffrés et les étiquettes. Testez une autre clé ou une modification du texte chiffré. |
| [19 · Chiffrement hybride](https://rjeb-anas.github.io/Hachage-Chiffrement/#diapo-19) | Créez les clés, chiffrez le texte avec AES-GCM, protégez la clé de session avec RSA-OAEP puis ouvrez l’envoi côté destinataire. |

Les calculs utilisent Web Crypto sur l’appareil. Aucun fichier, texte ou secret n’est envoyé à un serveur. La lecture de fichiers est limitée à 32 Mio par fichier pour la démonstration en mémoire. Les deux participants de la simulation hybride sont représentés dans un même navigateur. La clé publique de Bob est supposée authentifiée. Les clés sont temporaires. Utilisez des données de démonstration.

## Présenter

- **Présenter** ouvre la première diapositive. Chaque simulation est aussi accessible depuis l’accueil.
- **← / →** ou **Page précédente / suivante** permettent de circuler entre les diapositives. Les flèches restent disponibles pour le curseur de bits ou la saisie de texte quand ces champs ont le focus.
- **B** ouvre le sommaire. **Entrée** valide une sélection et **Échap** ferme le menu.
- **F** active ou quitte le plein écran. **Début** et **Fin** mènent à l’accueil et aux références.

## Développement

Avec Node.js 24 et npm, exécutez les commandes suivantes à la racine du projet.

```sh
npm ci
npm test
npm run dev
```

La commande `npm run build` produit un fichier autonome `dist/index.html` pour une présentation hors connexion. Web Crypto nécessite un contexte sécurisé dans le navigateur. Utilisez un navigateur récent, HTTPS ou localhost. Conservez le PDF dans le même dossier que le HTML pour que le lien vers le cours imprimable fonctionne hors ligne. Les liens de référence nécessitent une connexion internet.

GitHub Actions lance les tests puis publie la présentation sur GitHub Pages à chaque mise à jour de `main`.

## Sources

- [FIPS 180-4 · SHA-256](https://csrc.nist.gov/pubs/fips/180-4/upd1/final), [FIPS 197 · AES](https://csrc.nist.gov/pubs/fips/197/final) et [NIST SP 800-38D · GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)
- [RFC 5116 · AEAD](https://www.rfc-editor.org/rfc/rfc5116.html), [RFC 8017 · RSA-OAEP](https://www.rfc-editor.org/rfc/rfc8017.html), [RFC 9106 · Argon2](https://www.rfc-editor.org/rfc/rfc9106.html) et [RFC 2104 · HMAC](https://www.rfc-editor.org/rfc/rfc2104.html)
- [W3C · Web Cryptography API](https://www.w3.org/TR/webcrypto/)

Interface adaptée du projet [SSH-Telnet-Protocols](https://github.com/Rjeb-Anas/SSH-Telnet-Protocols). Logo FST Fès, polices Manrope, Source Serif 4 et JetBrains Mono, icônes Lucide. Les mentions des bibliothèques figurent dans `THIRD_PARTY_NOTICES.txt`.
