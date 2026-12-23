// "We wish you a merry Christmas": [note in hertz, when it starts in seconds]
const melody = [
  [392, 0],
  [523, 0.35],
  [523, 0.7],
  [587, 0.88],
  [523, 1.05],
  [494, 1.23],
  [440, 1.4],
  [440, 1.75],
]

let audioContext = null

// The recording is public/santa.mp3. It starts with silence, so we skip to where Santa speaks.
const santaVoice = new Audio('/santa.mp3')
const santaStarts = 0.9

const playBells = () => {
  if (!audioContext) return

  melody.forEach(([note, start]) => {
    const time = audioContext.currentTime + start
    const bell = audioContext.createOscillator()
    const volume = audioContext.createGain()

    bell.type = 'triangle'
    bell.frequency.value = note * 2
    volume.gain.setValueAtTime(0.08, time)
    volume.gain.exponentialRampToValueAtTime(0.001, time + 0.7)

    bell.connect(volume).connect(audioContext.destination)
    bell.start(time)
    bell.stop(time + 0.7)
  })
}

export const stopSanta = () => {
  santaVoice.pause()
  audioContext?.close()
  audioContext = null
}

export const playSanta = () => {
  stopSanta()
  if (window.AudioContext) audioContext = new AudioContext()
  playBells()

  santaVoice.currentTime = santaStarts
  // If the recording is missing or blocked, the bells still play
  santaVoice.play().catch(() => {})
}
