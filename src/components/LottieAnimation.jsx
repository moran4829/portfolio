import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'

export default function LottieAnimation({ src, className, loop = true }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch(src)
      .then((res) => res.json())
      .then(setData)
      .catch((err) => console.error('Lottie load error:', err))
  }, [src])

  if (!data) return null
  return <Lottie animationData={data} loop={loop} className={className} />
}
