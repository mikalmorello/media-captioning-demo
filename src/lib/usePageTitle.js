import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | Accessible Media Analytics (sample data)`
  }, [title])
}
