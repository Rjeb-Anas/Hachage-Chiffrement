export const references = [
  ['FIPS 180-4', 'SHA-256', 'Fonctions de hachage', 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final'],
  ['FIPS 197', 'AES', 'Chiffrement symétrique', 'https://csrc.nist.gov/pubs/fips/197/final'],
  ['SP 800-38D', 'Mode GCM', 'Chiffrement authentifié', 'https://csrc.nist.gov/pubs/sp/800/38/d/final'],
  ['RFC 5116', 'AEAD', 'Nonces et authentification'],
  ['RFC 8017', 'RSA-OAEP', 'Chiffrement à clé publique'],
  ['RFC 9106', 'Argon2id', 'Protection des mots de passe'],
  ['RFC 2104', 'HMAC', 'Authentification de messages'],
  ['RFC 4648', 'Base64', 'Encodage de données'],
  [
    'FIPS 186-5',
    'Signatures',
    'Vérification de l’origine',
    'https://csrc.nist.gov/pubs/fips/186-5/final',
  ],
  [
    'OWASP',
    'Gestion des clés',
    'Stockage et rotation',
    'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html',
  ],
  [
    'OWASP',
    'Mots de passe',
    'Sel et vérification',
    'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
  ],
  ['W3C', 'Web Crypto', 'Calculs dans le navigateur', 'https://www.w3.org/TR/webcrypto/'],
].map(([id, title, info, url]) => [
  id,
  title,
  info,
  url || 'https://www.rfc-editor.org/rfc/rfc' + id.slice(4) + '.html',
])
