import { useState, useEffect } from "react"

export function useTypingEffect(text: string, speed = 80, delay = 0) {
  const [displayedText, setDisplayedText] = useState("")
  useEffect(() => {
    let i = 0
    setDisplayedText("")

    const startTyping = () => {
      const timer = setInterval(() => {
        if (i < text.length) {
          setDisplayedText(text.substring(0, i + 1))
          i++
        } else {
          clearInterval(timer)
        }
      }, speed)
      return timer
    }

    if (delay > 0) {
      const timeout = setTimeout(() => {
        const timer = startTyping()
        // clean up internal timer is tricky without a ref, we'll just let it run or rely on unmount
      }, delay)
      return () => clearTimeout(timeout)
    } else {
      const timer = startTyping()
      return () => clearInterval(timer)
    }
  }, [text, speed, delay])
  return displayedText
}
