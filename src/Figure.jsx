import {
  FileText,
  KeyRound,
  LockKeyhole,
  Fingerprint,
  ShieldCheck,
  Mail,
  FileCheck2,
  Signature,
  Binary,
  UserRound,
} from 'lucide-react'
const panels = {
  split: [
    [FileText, 'Relevé de notes', 'Document original'],
    [Fingerprint, 'Hachage', 'Empreinte de référence'],
    [LockKeyhole, 'Chiffrement', 'Document confidentiel'],
    [Signature, 'Signature', 'Origine vérifiable'],
  ],
  digest: [
    [FileText, 'Texte', 'abc'],
    [Binary, 'Octets UTF-8', '61 62 63'],
    [
      Fingerprint,
      'SHA-256 · 256 bits',
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    ],
  ],
  change: [
    [Binary, 'Lettre A', '01000001'],
    [Binary, 'Symbole @', '01000000'],
    [Fingerprint, 'SHA-256 de A', '559aead08264d579…'],
    [Fingerprint, 'SHA-256 de @', 'c3641f8544d7c02f…'],
  ],
  files: [
    [FileCheck2, 'Référence de l’éditeur', 'Empreinte A'],
    [FileText, 'Fichier téléchargé', 'Calcul local de SHA-256'],
    [Fingerprint, 'Résultat local', 'Empreinte B'],
    [ShieldCheck, 'Comparaison', 'Vérifier que A et B concordent'],
  ],
  salt: [
    [KeyRound, 'Inscription', 'Mot de passe + sel aléatoire'],
    [Fingerprint, 'Argon2id', 'Coût en mémoire et en temps'],
    [ShieldCheck, 'Données enregistrées', 'Sel, paramètres et résultat'],
  ],
  symmetric: [
    [FileText, 'Alice', 'Message en clair'],
    [LockKeyhole, 'AES-GCM', 'Clé secrète et nonce unique'],
    [Mail, 'Envoi', 'Nonce, texte chiffré et étiquette'],
    [UserRound, 'Bob', 'Vérification avec la même clé'],
  ],
  gcm: [
    [Binary, 'Nonce', '12 octets'],
    [LockKeyhole, 'Texte chiffré', 'Même longueur que le message'],
    [ShieldCheck, 'Étiquette', '16 octets'],
    [FileCheck2, 'Exemple pour 8 octets en clair', '12 + 8 + 16 = 36 octets transmis'],
  ],
  hybrid: [
    [UserRound, 'Alice', 'Clé publique vérifiée de Bob'],
    [LockKeyhole, 'AES-GCM', 'Chiffrement du message'],
    [KeyRound, 'RSA-OAEP', 'Protection de la clé AES'],
    [Mail, 'Bob', 'Clé privée → clé AES → message'],
  ],
  sign: [
    [FileText, 'Émetteur', 'Document original'],
    [Signature, 'Signature', 'Clé privée de l’émetteur'],
    [Mail, 'Envoi', 'Document et signature'],
    [ShieldCheck, 'Vérification', 'Clé publique de l’émetteur'],
  ],
}
export default function Figure({ slide }) {
  return (
    <div className="stack">
      {panels[slide.visual].map(([Icon, t, d]) => (
        <div key={t}>
          <strong>
            <Icon />
          </strong>
          <section>
            <b>{t}</b>
            <p className={['digest', 'change'].includes(slide.visual) ? 'mono' : ''}>{d}</p>
          </section>
        </div>
      ))}
    </div>
  )
}
