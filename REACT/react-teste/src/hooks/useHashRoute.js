import { useEffect, useState } from 'react'
import { HOME_PATH } from '../data/routes'

// Só hashes que começam com "#/" são páginas; os demais (ex.: #temas) são âncoras na página atual
const PAGE_HASH_PREFIX = '#/'

function readPathFromHash() {
  const { hash } = window.location
  return hash.startsWith(PAGE_HASH_PREFIX) ? hash.slice(1) : HOME_PATH
}

/**
 * Roteamento simples pelo hash da URL, sem dependências externas.
 * Funciona em qualquer hospedagem estática, sem configurar o servidor.
 *
 * @returns {string} caminho da página atual
 */
function useHashRoute() {
  const [currentPath, setCurrentPath] = useState(readPathFromHash)

  useEffect(() => {
    const handleHashChange = () => {
      const nextPath = readPathFromHash()
      setCurrentPath((previousPath) => {
        // Ao trocar de página, volta para o topo; âncoras na mesma página mantêm a rolagem
        if (nextPath !== previousPath) {
          window.scrollTo(0, 0)
        }
        return nextPath
      })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return currentPath
}

export default useHashRoute
