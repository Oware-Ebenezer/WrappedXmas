// Santa hides behind the card and pops up when the envelope opens
export const Santa = ({ isOpen }) => {
  return (
    <div
      aria-hidden="true"
      className={`absolute -top-26 left-1/2 -translate-x-1/2 transition duration-700 motion-reduce:transition-none ${
        isOpen ? 'translate-y-0 opacity-100 delay-1000' : 'translate-y-20 opacity-0'
      }`}
    >
      <svg viewBox="0 0 120 125" className="w-28">
        {/* Hat */}
        <path d="M24 52 Q30 8 66 10 Q98 12 104 40 L96 52 Z" className="fill-red-600" />
        <circle cx="104" cy="42" r="9" className="fill-white" />
        {/* Beard and face */}
        <path d="M18 62 Q14 125 60 125 Q106 125 102 62 Z" className="fill-white" />
        <path d="M28 56 H92 V74 Q92 92 60 92 Q28 92 28 74 Z" className="fill-orange-200" />
        <rect x="17" y="44" width="86" height="17" rx="8.5" className="fill-slate-100" />
        {/* Eyes, cheeks, moustache, nose and mouth */}
        <circle cx="46" cy="70" r="3.5" className="fill-slate-900" />
        <circle cx="74" cy="70" r="3.5" className="fill-slate-900" />
        <circle cx="38" cy="79" r="5" className="fill-red-300" />
        <circle cx="82" cy="79" r="5" className="fill-red-300" />
        <path d="M60 84 Q46 78 36 92 Q50 99 60 90 Q70 99 84 92 Q74 78 60 84 Z" className="fill-slate-100" />
        <circle cx="60" cy="79" r="6" className="fill-red-400" />
        <path d="M53 96 Q60 105 67 96 Z" className="fill-red-900" />
      </svg>

      <span className="absolute top-3 left-full rounded-2xl rounded-bl-none bg-white px-3 py-2 text-sm font-bold whitespace-nowrap text-red-800">
        Ho ho ho!
      </span>
    </div>
  )
}
