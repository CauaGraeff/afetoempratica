// Caminhos das páginas do site, usados pelo roteamento por hash (ex.: #/o-que-e-ser-aliade)

export const HOME_PATH = '/'
export const ALLY_GUIDE_PATH = '/o-que-e-ser-aliade'
export const ABOUT_PROJECT_PATH = '/sobre-o-projeto'
export const MURAL_PATH = '/mural'
export const GUIDES_PATH = '/guias'
export const EMERGENCY_PATH = '/emergencia'

/**
 * Monta o link para uma página do site.
 *
 * @param {string} path caminho da página
 * @returns {string} href no formato usado pelo roteamento por hash
 */
export function buildPageHref(path) {
  return `#${path}`
}
