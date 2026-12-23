import { useState } from 'react'
import { WishCard } from './WishCard'
import { createWishLink } from '../utils/wishLink'

const inputStyle =
  'mt-1 w-full rounded-lg bg-white p-3 text-base text-slate-900 placeholder:text-slate-500 focus:outline-4 focus:outline-amber-300'

export const WishForm = () => {
  const [wish, setWish] = useState({ to: '', message: '', from: '' })
  const [link, setLink] = useState('')
  const [status, setStatus] = useState('')

  // One function for all three inputs: the input's name says which value to change
  const handleChange = (event) => {
    setWish({ ...wish, [event.target.name]: event.target.value })
    setLink('')
    setStatus('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!wish.to.trim() || !wish.message.trim() || !wish.from.trim()) {
      setStatus('Please fill in both names and a message.')
      return
    }

    const newLink = createWishLink(wish)
    setLink(newLink)

    try {
      await navigator.clipboard.writeText(newLink)
      setStatus('Link copied! Paste it to your loved one.')
    } catch {
      setStatus('Your link is ready. Copy it from the box below.')
    }
  }

  const whatsAppText = encodeURIComponent(`I have a Christmas wish for you: ${link}`)

  return (
    <div className="w-full max-w-4xl">
      <h1 className="text-center font-festive text-5xl text-blue-50 sm:text-6xl">Send a Christmas wish</h1>

      <div className="mt-8 grid items-center gap-8 md:grid-cols-2 font-plus-jakarta-sans">
        <form onSubmit={handleSubmit} className="min-w-0 space-y-4 text-blue-50">
          <label className="block ">
            Their name
            <input name="to" value={wish.to} onChange={handleChange} maxLength={30} required placeholder="Ama" className={inputStyle} />
          </label>

          <label className="block">
            Your message
            <textarea name="message" value={wish.message} onChange={handleChange} maxLength={160} required rows={3} placeholder="I hope you have a wonderful day!" className={inputStyle} />
          </label>

          <label className="block">
            Your name
            <input name="from" value={wish.from} onChange={handleChange} maxLength={30} required placeholder="Ebenezer" className={inputStyle} />
          </label>

          <button type="submit" className="w-full cursor-pointer rounded-lg bg-amber-300 p-3 font-bold text-red-950 hover:bg-amber-200 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
            Create my link
          </button>

          <p aria-live="polite" className="min-h-6 text-center text-amber-200">{status}</p>

          {link && (
            <div className="space-y-3">
              <input readOnly value={link} aria-label="Your wish link" onFocus={(event) => event.target.select()} className={inputStyle} />
              <div className="flex flex-col gap-3 text-center sm:flex-row">
                <a href={`https://wa.me/?text=${whatsAppText}`} target="_blank" rel="noreferrer" className="flex-1 rounded-lg bg-green-800 p-3 font-bold hover:bg-green-700">
                  Share on WhatsApp
                </a>
                <a href={link} target="_blank" rel="noreferrer" className="flex-1 rounded-lg border border-blue-200 p-3 font-bold hover:bg-blue-900">
                  See what they see
                </a>
              </div>
            </div>
          )}
        </form>

        <div className="mx-auto w-full max-w-xs min-w-0">
          <p className="mb-2 text-center text-sm text-blue-200">Live preview</p>
          <WishCard
            to={wish.to || 'Ama'}
            message={wish.message || 'I hope you have a wonderful day!'}
            from={wish.from || 'Ebenezer'}
          />
        </div>
      </div>
    </div>
  )
}
