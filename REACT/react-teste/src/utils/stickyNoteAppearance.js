// Define a aparência de cada post-it: cor, cor da tachinha, inclinação, deslocamento e ponta dobrada.
// Post-its novos recebem uma aparência sorteada na hora em que são criados, salva junto com o depoimento.
// Os que não têm aparência salva (como os exemplos fixos) usam uma aparência calculada a partir do id,
// que é sempre a mesma para o mesmo post-it.

import { LARGE_NOTE_MIN_LENGTH } from '../data/muralContent'

// Arco-íris em tons pastel (vermelho, laranja, amarelo, verde, azul, anil e violeta), mais o rosa.
// O violeta continua com o nome 'lilac' para os post-its já salvos com essa cor não mudarem.
const NOTE_COLORS = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'lilac', 'pink']
const PIN_COLORS = ['red', 'blue', 'green', 'yellow', 'purple']

// Limites da "bagunça" de cada post-it: o suficiente para parecer feito à mão sem atrapalhar a leitura
const MIN_TILT_DEGREES = 1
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

// Converte um número entre 0 e 1 para um valor entre -limit e +limit
function spread(randomValue, limit) {
  return (randomValue * 2 - 1) * limit
}

function pickFrom(list, randomValue) {
  return list[Math.floor(randomValue * list.length)]
}

function roundToTenth(value) {
  return Math.round(value * 10) / 10
}

/**
 * Monta uma aparência a partir de uma fonte de números entre 0 e 1.
 * A inclinação nunca fica quase reta e, se tiltSign for informado, segue esse sentido.
 *
 * @param {(feature: string) => number} random fonte de números entre 0 e 1 para cada característica
 * @param {number | null} tiltSign 1 (horário), -1 (anti-horário) ou null para sortear
 */
function buildAppearance(random, tiltSign = null) {
  const sign = tiltSign ?? (random('tilt-sign') < 0.5 ? -1 : 1)
  const tiltMagnitude = MIN_TILT_DEGREES + random('tilt') * (MAX_TILT_DEGREES - MIN_TILT_DEGREES)

  return {
    noteColor: pickFrom(NOTE_COLORS, random('color')),
    pinColor: pickFrom(PIN_COLORS, random('pin-color')),
    tilt: roundToTenth(sign * tiltMagnitude),
    offsetX: Math.round(spread(random('offset-x'), MAX_OFFSET_PIXELS)),
    offsetY: Math.round(spread(random('offset-y'), MAX_OFFSET_PIXELS)),
    pinShift: Math.round(spread(random('pin-shift'), MAX_PIN_SHIFT_PERCENT)),
    isFolded: random('corner') < FOLDED_CORNER_CHANCE,
  }
}

/**
 * Sorteia a aparência de um post-it novo.
 * Para o mural não ficar uniforme, ele inclina para o lado oposto ao post-it anterior.
 *
 * @param {{ tilt: number } | null} previousAppearance aparência do post-it criado antes deste, se houver
 */
export function createRandomAppearance(previousAppearance = null) {
  const previousTilt = previousAppearance?.tilt
  const tiltSign = typeof previousTilt === 'number' && previousTilt !== 0 ? -Math.sign(previousTilt) : null
  return buildAppearance(() => Math.random(), tiltSign)
}

// Aparência fixa calculada pelo id, para post-its sem aparência salva
function getAppearanceFromId(testimonialId) {
  return buildAppearance((feature) => hashText(`${testimonialId}:${feature}`) / 2 ** 32)
}

function isWithin(value, limit) {
  return typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= limit
}

/**
 * Confere se uma aparência salva é válida. Os dados vêm do navegador (e no futuro da API),
 * então nada fora das listas e limites conhecidos chega ao estilo do post-it.
 */
export function isValidAppearance(appearance) {
  return (
    appearance !== null &&
    typeof appearance === 'object' &&
    NOTE_COLORS.includes(appearance.noteColor) &&
    PIN_COLORS.includes(appearance.pinColor) &&
    isWithin(appearance.tilt, MAX_TILT_DEGREES) &&
    isWithin(appearance.offsetX, MAX_OFFSET_PIXELS) &&
    isWithin(appearance.offsetY, MAX_OFFSET_PIXELS) &&
    isWithin(appearance.pinShift, MAX_PIN_SHIFT_PERCENT) &&
    typeof appearance.isFolded === 'boolean'
  )
}

/**
 * @param {{ id: string, message: string, appearance?: object }} testimonial depoimento exibido no post-it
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
export function getStickyNoteAppearance({ id, message, appearance }) {
  const baseAppearance = isValidAppearance(appearance) ? appearance : getAppearanceFromId(id)

  return {
    ...baseAppearance,
    isLarge: message.length >= LARGE_NOTE_MIN_LENGTH,
  }
}
