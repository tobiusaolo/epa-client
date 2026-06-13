import { useEffect } from 'react'

const BASE = 'EPA Carriers'

export default function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title
    document.title = title ? `${title} · ${BASE}` : BASE
    return () => {
      document.title = previous
    }
  }, [title])
}
