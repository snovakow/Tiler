import { Canvas, type Dpr, type RootState } from '@react-three/fiber'

// A canvas with an alpha channel, so that wherever nothing is drawn the page beneath shows through, its pixels
// premultiplied by their alpha, as the browser composites them. Antialiasing is off: the background is to be one flat
// picture facing the screen, with no edges of its own to smooth, and smoothing would cost a multisampled copy of a
// canvas the size of the window
const gl = { alpha: true, premultipliedAlpha: true, antialias: false }

// The canvas's pixels for each CSS pixel: the display's own, held between 1 and 2, since past 2 a canvas the size of
// the window grows by the square for detail that is hardly seen
const dpr: Dpr = [1, 2]

// The layer's place: fixed over the whole window, behind the page's content, which the stylesheet stacks above it, and
// letting every press through to the page. React Three Fiber lays out the element it wraps its canvas in with inline
// styles, which a stylesheet overrides only with !important, so these are inline too
const layer = { position: 'fixed', inset: 0, pointerEvents: 'none' } as const

// Sets the colour the canvas clears to: black with an alpha of 0, which is nothing at all, so a cleared canvas hides
// nothing of the page. three.js starts a canvas with an alpha channel this way, but the transparency is the point, and
// a clear colour set without its alpha makes the canvas opaque, so the alpha is written out here
function clearToTransparent(state: RootState) {
  state.gl.setClearColor(0x000000, 0)
}

// Tiler's background layer, between the page's sky and its content: a transparent canvas over the whole window, drawn
// with three.js's WebGL renderer. It draws nothing yet. Its camera is orthographic, measuring the canvas in CSS pixels
// from its centre, because the background is to be one flat picture across the screen. Its output has no tone mapping
// and is in sRGB, so whatever it draws keeps the colours it was painted in. It renders only when something asks it to,
// as a change in the window's size does, since nothing on it moves yet, and assistive technology passes over it, as it
// would a background image
export function Backdrop() {
  return (
    <Canvas
      style={layer}
      aria-hidden="true"
      gl={gl}
      dpr={dpr}
      orthographic
      flat
      frameloop="demand"
      onCreated={clearToTransparent}
    />
  )
}
