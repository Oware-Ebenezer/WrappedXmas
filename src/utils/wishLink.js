// Scrambles the wish so nobody can read it by looking at the link.
// This hides the surprise, but it is not a password: don't put secrets in a wish.
const encodeWish = (wish) => btoa(encodeURIComponent(JSON.stringify(wish)))
const decodeWish = (code) => JSON.parse(decodeURIComponent(atob(code)))

// Turns a wish into a link: { to: 'Ama', ... } becomes "?wish=JTdCJTIy..."
export const createWishLink = (wish) => {
  const code = encodeWish({
    to: wish.to.trim(),
    message: wish.message.trim(),
    from: wish.from.trim(),
  })
  const params = new URLSearchParams({ wish: code })

  return `${window.location.origin}${window.location.pathname}?${params}`
}

// Reads the wish back out of the link. Returns null if the link has no wish.
export const readWishFromLink = () => {
  const params = new URLSearchParams(window.location.search)

  try {
    // Links made before we hid the message still use ?to=...&message=...&from=...
    const wish = params.has('wish') ? decodeWish(params.get('wish')) : Object.fromEntries(params)
    const { to, message, from } = wish
    const isComplete = [to, message, from].every((text) => typeof text === 'string' && text)

    return isComplete ? { to, message, from } : null
  } catch {
    // The link was cut short or changed, so there is no wish to show
    return null
  }
}
