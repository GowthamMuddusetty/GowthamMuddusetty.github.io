import { useState, useEffect } from 'react'

export default function useTyping(words: string[]): string {
  const [txt, setTxt] = useState('')
  useEffect(() => {
    let pi = 0, ci = 0, del = false
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const w = words[pi]
      setTxt(w.slice(0, ci))
      let d = 75
      if (!del && ci < w.length) ci++
      else if (!del && ci === w.length) { del = true; d = 1500 }
      else if (del && ci > 0) { ci--; d = 38 }
      else { del = false; pi = (pi + 1) % words.length; d = 260 }
      timer = setTimeout(tick, d)
    }
    tick()
    return () => clearTimeout(timer)
  }, [words])
  return txt
}
