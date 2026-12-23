// 30 snowflakes. The maths spreads them out so they differ in place, size and speed.
const snowflakes = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  size: 3 + (index % 4),
  duration: `${8 + (index % 6)}s`,
  delay: `-${(index * 1.7) % 13}s`,
}))

export const Snow = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden motion-reduce:hidden">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="absolute -top-2 animate-snowfall rounded-full bg-blue-100/80"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  )
}
