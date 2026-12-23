import { Star } from 'lucide-react'

export const WishCard = ({ to, message, from, isOpen = true }) => {
  // Every line shares this style. The delay on each line makes them appear one by one.
  const line = `transition duration-700 motion-reduce:transition-none ${
    isOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
  }`

  return (
    <div className="w-full rounded-lg bg-amber-50 p-5 text-center text-red-950 sm:p-6">
      <Star className={`mx-auto fill-amber-400 text-amber-500 ${line} delay-500`} size={24} />
      <p className={`mt-1 font-festive text-3xl ${line} delay-700`}>Merry Christmas,</p>
      <p className={`font-festive text-5xl text-red-700 wrap-break-word mt-3 ${line} delay-900`}>{to}</p>
      <p className={`mt-3 wrap-break-word ${line} delay-1100 font-plus-jakarta-sans font-bold`}>{message}</p>
      <p className={`font-plus-jakarta-sans font-semibold mt-3 text-sm wrap-break-word ${line} delay-1300`}>With love, {from}</p>
    </div>
  )
}
