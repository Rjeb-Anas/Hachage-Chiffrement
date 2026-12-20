export const encode = (text) => new TextEncoder().encode(text)
export const hex = (data) =>
  Array.from(new Uint8Array(data), (b) => b.toString(16).padStart(2, '0')).join('')
export const digest = async (bytes) => new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
export const bits = (bytes) => Array.from(bytes, (b) => b.toString(2).padStart(8, '0')).join('')
export function flip(bytes, index = 0) {
  const changed = bytes.slice()
  changed[Math.floor(index / 8)] ^= 1 << (7 - (index % 8))
  return changed
}
const aes = { name: 'AES-GCM', length: 256 }
export const makeKey = (canWrap = false) =>
  crypto.subtle.generateKey(aes, canWrap, ['encrypt', 'decrypt'])
export async function seal(text, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, tagLength: 128 },
    key,
    encode(text),
  )
  return { iv, bytes: new Uint8Array(encrypted) }
}
export async function open(packet, key, modified = false) {
  const bytes = modified ? flip(packet.bytes) : packet.bytes
  const output = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: packet.iv, tagLength: 128 },
    key,
    bytes,
  )
  return new TextDecoder().decode(output)
}
const rsa = { name: 'RSA-OAEP' }
export const makePair = () =>
  crypto.subtle.generateKey(
    { ...rsa, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    false,
    ['wrapKey', 'unwrapKey'],
  )
export const wrap = (key, recipient) => crypto.subtle.wrapKey('raw', key, recipient.publicKey, rsa)
export const unwrap = (data, recipient) =>
  crypto.subtle.unwrapKey('raw', data, recipient.privateKey, rsa, aes, false, ['decrypt'])
