import { useState } from 'react'
import { Heart } from 'lucide-react'
import { WishCard } from './WishCard'

export const Envelope = ({ wish }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex w-full flex-col items-center">
      <h1 className="text-center font-festive text-4xl text-blue-50 wrap-break-word sm:text-6xl">
        {isOpen ? 'A wish for you' : `${wish.to}, you have a wish waiting`}
      </h1>
      <p className="mt-2 text-center text-blue-200">
        {isOpen ? 'Tap the envelope to close it' : 'Tap the envelope to open it'}
      </p>

      <div className={`relative isolate mt-10 w-full max-w-xs ${isOpen ? '' : 'animate-wiggle motion-reduce:animate-none'}`}>
        {/* The card: its row grows from 0fr (hidden) to 1fr (full height) */}
        <div
          inert={!isOpen}
          className={`relative z-10 mx-4 grid transition-all duration-1000 motion-reduce:transition-none ${
            isOpen ? '-mb-24 grid-rows-[1fr] delay-300' : 'mb-0 grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden rounded-lg bg-amber-50">
            <WishCard {...wish} isOpen={isOpen} />
            {/* Empty space for the part of the card that stays in the envelope */}
            <div className="h-24" />
          </div>
        </div>

        {/* The envelope: back, flap, front and seal are stacked with z-index */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close the envelope' : 'Open the envelope'}
          className="relative block aspect-5/3 w-full cursor-pointer rounded-lg focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
        >
          <span className="absolute inset-0 rounded-lg bg-red-950" />

          <svg viewBox="0 0 300 180" className="absolute inset-0 z-20 size-full" aria-hidden="true">
            <path d="M0 6 L150 85 L300 6 V172 Q300 180 292 180 H8 Q0 180 0 172 Z" className="fill-red-700" />
          </svg>

          <svg
            viewBox="0 0 300 100"
            className={`absolute inset-x-0 top-0 w-full origin-top transition-all duration-500 motion-reduce:transition-none ${
              isOpen ? 'z-0 rotate-x-180' : 'z-30 rotate-x-0'
            }`}
            aria-hidden="true"
          >
            <path d="M8 0 H292 Q300 0 296 5 L150 100 L4 5 Q0 0 8 0 Z" className="fill-red-800" />
          </svg>

          <span
            className={`absolute top-[55%] left-1/2 z-40 flex size-14 -translate-1/2 items-center justify-center rounded-full bg-amber-300 text-red-800 transition duration-300 motion-reduce:transition-none ${
              isOpen ? 'scale-150 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            <Heart size={24} className="fill-red-800" />
          </span>
        </button>
      </div>

      {isOpen && (
        <a href={window.location.pathname} className="mt-8 rounded-lg p-3 text-blue-100 underline underline-offset-4 hover:text-white">
          Send a wish of your own
        </a>
      )}
    </div>
  )
}
