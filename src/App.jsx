import { Envelope } from './components/Envelope'
import { Snow } from './components/Snow'
import { WishForm } from './components/WishForm'
import { readWishFromLink } from './utils/wishLink'

const App = () => {
  const wish = readWishFromLink()

  return (
    <div className="min-h-dvh bg-red-950">
      <Snow />
      <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip p-4 py-10 sm:p-8">
        {wish ? <Envelope wish={wish} /> : <WishForm />}
      </main>
    </div>
  )
}

export default App
