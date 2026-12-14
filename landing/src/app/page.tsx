import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import WhatIs from '@/components/WhatIs'
import Frameworks from '@/components/Frameworks'
import HowItWorks from '@/components/HowItWorks'
import Features from '@/components/Features'
import CTA from '@/components/CTA'

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <Hero />
      <Marquee />
      <WhatIs />
      <Frameworks />
      <HowItWorks />
      <Features />
      <CTA />
    </div>
  )
}
