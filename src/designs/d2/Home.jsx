import Features from './parts/Features.jsx'
import Hero from './parts/Hero.jsx'
import Pricing from './parts/Pricing.jsx'
import { CallUs, Future, Smart, Video } from './parts/Sections.jsx'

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
