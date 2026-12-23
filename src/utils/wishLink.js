// Turns a wish into a link: { to: 'Ama', ... } becomes "?to=Ama&..."
export const createWishLink = (wish) => {
  const params = new URLSearchParams({
    to: wish.to.trim(),
    message: wish.message.trim(),
    from: wish.from.trim(),
  })

  return `${window.location.origin}${window.location.pathname}?${params}`
}

// Reads the wish back out of the link. Returns null if the link has no wish.
export const readWishFromLink = () => {
  const params = new URLSearchParams(window.location.search)
  const to = params.get('to')
  const message = params.get('message')
  const from = params.get('from')

  if (!to || !message || !from) return null

  return { to, message, from }
}
