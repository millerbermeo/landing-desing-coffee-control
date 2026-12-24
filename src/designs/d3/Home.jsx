import Hero from './parts/Hero.jsx'
import Features from './parts/Features.jsx'
import Pricing from './parts/Pricing.jsx'
import { Future, Smart, Video } from './parts/Future.jsx'
import CallUs from './parts/CallUs.jsx'

// Vista Inicio: cada sección es un mosaico con su propio ritmo.
export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <Future />
      <Video />
      <Smart />
      <CallUs />
    </>
  )
}
