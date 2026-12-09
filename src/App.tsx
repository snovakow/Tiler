import { Backdrop } from './backdrop/Backdrop.tsx'

// The page, back to front: the sky the stylesheet paints behind everything, Tiler's transparent canvas over the sky,
// and the page's own content over both
function App() {
  return (
    <>
      <Backdrop />
      <main className="foreground">
        <h1>Tiler</h1>
        <p>
          Animated canvas experiments, each painted into a tile that repeats across the page as a transparent, zoomable
          background.
        </p>
      </main>
    </>
  )
}

export default App
