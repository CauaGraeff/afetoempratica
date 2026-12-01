// Define a aparência de cada post-it a partir do id e do texto do depoimento.
// Assim cada post-it mantém sempre o mesmo visual, sem precisar salvar isso junto com o depoimento.

import { LARGE_NOTE_MIN_LENGTH } from '../data/muralContent'

const NOTE_COLORS = ['yellow', 'pink', 'blue', 'green', 'orange', 'lilac']
const PIN_COLORS = ['red', 'blue', 'green', 'yellow', 'purple']

// Limites da "bagunça" de cada post-it: o suficiente para parecer feito à mão sem atrapalhar a leitura
const MAX_TILT_DEGREES = 6
const MAX_OFFSET_PIXELS = 8
const MAX_PIN_SHIFT_PERCENT = 18

// Mais ou menos 1 em cada 3 post-its fica com a ponta dobrada
const FOLDED_CORNER_CHANCE = 0.35

// Hash FNV-1a com uma mistura final, para ids parecidos (ex.: "sample-1" e "sample-2") gerarem visuais bem diferentes
function hashText(text) {
  let hash = 2166136261
  for (const character of text) {
    hash = Math.imul(hash ^ character.codePointAt(0), 16777619)
  }
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507)
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909)
  return (hash ^ (hash >>> 16)) >>> 0
}

// Gera um número entre 0 e 1 sempre igual para o mesmo id e a mesma característica
function seededRandom(testimonialId, feature) {
  return hashText(`${testimonialId}:${feature}`) / 2 ** 32
}

// Converte o número entre 0 e 1 para um valor entre -limit e +limit
function spread(randomValue, limit) {
  return (randomValue * 2 - 1) * limit
}

function pickFrom(list, randomValue) {
  return list[Math.floor(randomValue * list.length)]
}

/**
 * @param {{ id: string, message: string }} testimonial depoimento exibido no post-it
 * @returns {{
 *   noteColor: string,
 *   pinColor: string,
 *   tilt: number,
 *   offsetX: number,
 *   offsetY: number,
 *   pinShift: number,
 *   isFolded: boolean,
 *   isLarge: boolean,
 * }}
 */
export function getStickyNoteAppearance({ id, message }) {
  return {
    noteColor: pickFrom(NOTE_COLORS, seededRandom(id, 'color')),
    pinColor: pickFrom(PIN_COLORS, seededRandom(id, 'pin-color')),
    tilt: Number(spread(seededRandom(id, 'tilt'), MAX_TILT_DEGREES).toFixed(1)),
    offsetX: Math.round(spread(seededRandom(id, 'offset-x'), MAX_OFFSET_PIXELS)),
    offsetY: Math.round(spread(seededRandom(id, 'offset-y'), MAX_OFFSET_PIXELS)),
    pinShift: Math.round(spread(seededRandom(id, 'pin-shift'), MAX_PIN_SHIFT_PERCENT)),
    isFolded: seededRandom(id, 'corner') < FOLDED_CORNER_CHANCE,
    isLarge: message.length >= LARGE_NOTE_MIN_LENGTH,
  }
}
