import IntroWindow from './IntroWindow'
import RiseLogo from '../ui/RiseLogo'

export default function Intro({ onDone }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-ink md:flex-row">
      <RiseLogo className="pointer-events-none absolute left-1/2 top-5 z-[60] -translate-x-1/2 sm:top-6 [&>span:first-child]:size-11 [&>span:last-child]:text-4xl" />
      <IntroWindow eyebrow="I need" title={<>Window<br />Cleaning</>} onSelect={() => onDone('windows')} />
      <IntroWindow night eyebrow="I need" title={<>Holiday<br />Lights</>} onSelect={() => onDone('lights')} />
    </div>
  )
}
