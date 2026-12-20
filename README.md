# Hachage et chiffrement

[Ouvrir la présentation](https://rjeb-anas.github.io/Hachage-Chiffrement/)

Ce cours en français suit un exemple concret. Comment transmettre un relevé de notes, vérifier que son contenu est intact et identifier son émetteur ? Les 16 diapositives couvrent le hachage, le chiffrement symétrique et asymétrique, les mots de passe, les signatures et les codes d’authentification.

## Quatre simulations interactives

| Diapositive | Manipulation |
| --- | --- |
| [04 · Effet avalanche](https://rjeb-anas.github.io/Hachage-Chiffrement/#4) | Modifiez un seul bit avec le curseur, puis comparez deux textes identiques. La grille montre les bits différents dans les deux empreintes SHA-256. |
| [06 · Intégrité des fichiers](https://rjeb-anas.github.io/Hachage-Chiffrement/#6) | Comparez deux relevés dont une note diffère. Copiez l’original pour obtenir le même résultat, puis essayez deux fichiers locaux. |
| [10 · AES-256-GCM](https://rjeb-anas.github.io/Hachage-Chiffrement/#10) | Chiffrez le même texte deux fois. Observez les nonces, les textes chiffrés et les étiquettes. Testez une autre clé ou une modification du texte chiffré. |
| [12 · Chiffrement hybride](https://rjeb-anas.github.io/Hachage-Chiffrement/#12) | Créez les clés, chiffrez le texte avec AES-GCM, protégez la clé de session avec RSA-OAEP puis ouvrez l’envoi côté destinataire. |

Les calculs utilisent Web Crypto sur l’appareil. Aucun fichier, texte ou secret n’est envoyé à un serveur. La lecture de fichiers est limitée à 32 Mio par fichier pour la démonstration en mémoire. Les deux participants de la simulation hybride sont représentés dans un même navigateur. La clé publique de Bob est supposée authentifiée. Les clés sont temporaires. Utilisez des données de démonstration.

## Présenter

- **Démarrer la présentation** ouvre la première diapositive et demande le plein écran si le navigateur le permet. Chaque simulation est aussi accessible depuis l’accueil.
- **← / →** ou **Page précédente / suivante** permettent de circuler entre les diapositives. Les flèches restent disponibles pour le curseur de bits ou la saisie de texte quand ces champs ont le focus.
- **B** ouvre le sommaire. **Entrée** valide une sélection et **Échap** ferme le menu.
- **F** active ou quitte le plein écran. **Début** et **Fin** mènent à l’accueil et à la conclusion.

## Développement

Avec Node.js 24 et npm, exécutez les commandes suivantes à la racine du projet.

```sh
npm ci
npm test
npm run dev
```

La commande `npm run build` produit un fichier autonome `dist/index.html` pour une présentation hors connexion. Web Crypto nécessite un contexte sécurisé dans le navigateur. Utilisez un navigateur récent, HTTPS ou localhost. Les liens de référence nécessitent une connexion internet.

GitHub Actions lance les tests puis publie la présentation sur GitHub Pages à chaque mise à jour de `main`.

## Sources

- [FIPS 180-4 · SHA-256](https://csrc.nist.gov/pubs/fips/180-4/upd1/final), [FIPS 197 · AES](https://csrc.nist.gov/pubs/fips/197/final) et [NIST SP 800-38D · GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)
- [RFC 5116 · AEAD](https://www.rfc-editor.org/rfc/rfc5116.html), [RFC 8017 · RSA-OAEP](https://www.rfc-editor.org/rfc/rfc8017.html), [RFC 9106 · Argon2](https://www.rfc-editor.org/rfc/rfc9106.html) et [RFC 2104 · HMAC](https://www.rfc-editor.org/rfc/rfc2104.html)
- [W3C · Web Cryptography API](https://www.w3.org/TR/webcrypto/)

Interface adaptée du projet [SSH-Telnet-Protocols](https://github.com/Rjeb-Anas/SSH-Telnet-Protocols). Logo FST Fès, polices Manrope et JetBrains Mono, icônes Lucide. Les mentions des bibliothèques figurent dans `THIRD_PARTY_NOTICES.txt`.
