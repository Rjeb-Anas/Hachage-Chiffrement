import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hex, digest, flip, encode, seal, makeKey, open, wrap, unwrap, makePair } from '../src/crypto.js'

test('SHA-256 et sélection du bit de poids faible', async () => {
  assert.equal(
    hex(await digest(encode('abc'))),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  )
  const original = encode('A')
  assert.deepEqual(flip(original, 7), encode('@'))
  assert.deepEqual(original, encode('A'))
})
test('AES-GCM, nonce différent et rejet des modifications', async () => {
  const key = await makeKey(),
    text = 'Message à Fès 🔑'
  const a = await seal(text, key),
    b = await seal(text, key)
  assert.equal(a.iv.length, 12)
  assert.equal(a.bytes.length, encode(text).length + 16)
  assert.notDeepEqual(a.iv, b.iv)
  assert.equal(await open(a, key), text)
  await assert.rejects(open(a, key, true), { name: 'OperationError' })
  await assert.rejects(open(a, await makeKey()), { name: 'OperationError' })
})
test('Enveloppe hybride et clé du destinataire', async () => {
  const key = await makeKey(true),
    bob = await makePair()
  const packet = await seal('Bonjour', key)
  const wrapped = await wrap(key, bob)
  assert.equal(wrapped.byteLength, 256)
  assert.equal(bob.privateKey.extractable, false)
  assert.equal(await open(packet, await unwrap(wrapped, bob)), 'Bonjour')
  await assert.rejects(unwrap(wrapped, await makePair()), { name: 'OperationError' })
})
