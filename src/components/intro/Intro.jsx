import { useEffect, useState } from 'react'
import IntroWindow from './IntroWindow'
import RiseLogo from '../ui/RiseLogo'
import ScreenLoader from '../ui/ScreenLoader'

export default function Intro({ onDone }) {
  const [loadedImages, setLoadedImages] = useState([])
  const [minimumTimePassed, setMinimumTimePassed] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setMinimumTimePassed(true), 1000)
    return () => window.clearTimeout(timer)
  }, [])

  const markImageLoaded = (image) => {
    setLoadedImages((loaded) => loaded.includes(image) ? loaded : [...loaded, image])
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-ink md:flex-row">
      <RiseLogo className="pointer-events-none absolute left-1/2 top-5 z-[60] -translate-x-1/2 sm:top-6 [&>span:first-child]:size-11 [&>span:last-child]:text-4xl" />
      <IntroWindow eyebrow="I need" title={<>Window<br />Cleaning</>} onImageReady={() => markImageLoaded('windows')} onSelect={() => onDone('windows')} />
      <IntroWindow night eyebrow="I need" title={<>Holiday<br />Lights</>} onImageReady={() => markImageLoaded('lights')} onSelect={() => onDone('lights')} />
      {(loadedImages.length < 2 || !minimumTimePassed) && <ScreenLoader label="Loading home page pictures" />}
    </div>
  )
}
