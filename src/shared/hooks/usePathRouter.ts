import { useState, useEffect } from "react"

export function usePathRouter() {
  const [path, setPath] = useState<string>(() => window.location.pathname)
  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])
  return path
}
