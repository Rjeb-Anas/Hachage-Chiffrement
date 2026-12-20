import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chapters, slides, exercises } from '../src/lessons.js'
import { digest, encode, bits, flip, hex } from '../src/crypto.js'

test('Les chapitres incluent les exercices, les explications et les simulations prévues', () => {
  assert.equal(slides.length, 25)
  assert.equal(chapters.length, exercises.length)
  assert.deepEqual(
    slides.flatMap((s, i) => (s.lab ? [i + 1] : [])),
    [8, 10, 16, 19],
  )
  for (const s of slides) {
    assert.ok(s.title && s.intro)
    if (s.points) assert.equal(s.points.length, s.reading.length)
    if (s.lab) assert.ok(s.reading.length >= 3)
  }
})
test('Les exemples numériques du cours correspondent aux octets des simulations', async () => {
  const a = encode('A')
  const b = flip(a, 7)
  assert.deepEqual(b, encode('@'))
  const aa = bits(await digest(a))
  const bb = bits(await digest(b))
  assert.equal([...aa].filter((v, i) => v !== bb[i]).length, 136)
  assert.equal(slides[4].example[1].join(''), hex(await digest(encode('abc'))))
  assert.equal(hex(await digest(encode('abc\n'))).slice(0, 8), 'edeaaff3')
  assert.equal(encode('Fès').length, 4)
})
