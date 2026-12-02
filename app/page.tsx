'use client'

import dynamic from 'next/dynamic'
import Brusha from '@/components/ui/brusha-illustration-studio-hero'
import CurvedLoop from '@/components/ui/CurvedLoop'
import IosFaqSection from '@/components/ui/ios-faq-section'
import PixelBlast from '@/components/ui/PixelBlast'

const Skiper47 = dynamic(() => import('@/components/ui/skiper-carousel').then(m => m.Skiper47), {
  loading: () => <div className='mx-auto h-[460px] max-w-6xl animate-pulse rounded-3xl bg-white/30' />
})
const TimelineBlock01 = dynamic(() => import('@/components/ui/timeline-01'))
const FeaturesCards = dynamic(() => import('@/components/ui/feature-shader-cards'))
const InkOrbitFeatures = dynamic(() => import('@/components/ui/ink-orbit-features'))
const Timeline = dynamic(() => import('@/components/ui/timeline'))
const MeadowRiseFooter = dynamic(() => import('@/components/ui/meadow-rise-footer'))

export default function Home() {
  return (
    <main id='top' className='relative bg-[#f4f8ff] text-[#121212]'>
      {/* Lightweight DPR-capped PixelBlast background without expensive full-screen CSS blur */}
      <div className='pointer-events-none fixed inset-0 z-0 opacity-70'>
        <PixelBlast
          variant='square'
          pixelSize={4}
          dpr={1}
          color='#3b82f6'
          accentColor='#93c5fd'
          patternScale={2}
          patternDensity={0.85}
          softness={0.8}
          glow={0.35}
          twinkle={0.15}
          drift={0.2}
          hoverEffect='reveal'
          enableRipples={false}
          edgeFade={0.2}
          lightMode
        />
      </div>
      <div className='relative z-10'>
        <Brusha
          brand="Mu'jiza Engineering Designs"
          logo={{
            src: '/images/mujiza-logo.jpg',
            alt: "Mu'jiza Engineering Designs",
            width: 1080,
            height: 360
          }}
          navLinks={[
            { label: 'Services', href: '#services', icon: 'services' },
            { label: 'Disciplines', href: '#timeline', icon: 'timeline' },
            { label: 'Process', href: '#process', icon: 'process' },
            { label: 'Contact', href: '#contact', icon: 'contact' }
          ]}
          copy={{
            headline: ["Mu'jiza", 'Engineering Designs'],
            description: [
              'The Art of Building Wonders — Consult • Plan • Design • Execute.',
              'Powering UAE & global projects with smart engineering from India.'
            ],
            navCta: { label: 'Get in touch', href: '#contact' },
            primaryCta: { label: 'Explore services', href: '#services' },
            secondaryCta: { label: 'Design process', href: '#process' }
          }}
        />

        <div className='w-full border-y border-[#121212]/12 bg-white/45 py-1 text-[#121212] backdrop-blur-sm'>
          <CurvedLoop
            marqueeText='CIVIL & INFRASTRUCTURE   •   STRUCTURAL DESIGN   •   3D / 4D BIM & MEP   •   MECHANICAL & PIPING   •   UAE & INDIA   '
            shape='arc'
            curveAmount={65}
            speed={1.5}
            direction='left'
            fontSize={32}
            fontWeight={400}
            letterSpacing={4}
            separator='✦'
            separatorColor='#d24b3e'
            edgeFade={0.12}
            color='#121212'
            pauseOnHover
            interactive
          />
        </div>

        <section id='services' className='py-16 md:py-24'>
          <div className='mx-auto max-w-6xl px-6 text-center'>
            <p className='text-xs font-semibold tracking-[0.2em] text-[#d24b3e] uppercase'>
              Core Expertise
            </p>
            <h2
              className='mt-2 text-3xl font-medium tracking-tight text-[#1e1d1b] md:text-5xl'
              style={{ fontFamily: 'var(--font-changa-one), sans-serif' }}
            >
              Our Engineering Services
            </h2>
            <p className='mx-auto mt-3 max-w-2xl text-sm text-[#4a4a48] md:text-base'>
              Civil, Structural, Architectural, 3D/4D BIM, MEP & Mechanical Design Solutions.
            </p>
          </div>

          <div className='mt-8 w-full'>
            <Skiper47 />
          </div>
        </section>

        <TimelineBlock01 />

        <FeaturesCards />

        <section id='process' className='w-full'>
          <InkOrbitFeatures
            theme='light'
            brand="Mu'jiza"
            tag='Engineering Design Process'
            title={'From Vision to\n*Complete* Delivery'}
            collaboration={{
              title: '1. Understanding & 2. Concept Planning',
              description:
                'We analyse client needs, site conditions, budget & timeline, then develop practical engineering approaches.'
            }}
            reports={{
              title: '3. Detailed Design & 5. Final Delivery',
              description:
                'Accurate 2D/3D CAD & BIM models, structural & MEP drawings, specifications, and complete handover packages.'
            }}
            integrations={{
              title: '4. Review & Multidisciplinary Coordination',
              description:
                'Client feedback, clash detection, authority approvals, and revision management across every discipline.',
              tools: ['2D CAD', '3D BIM', 'MEP', 'FEA']
            }}
            insights={{
              title: 'Client Benefits & Value Engineering',
              description:
                'Reduced design errors, better 3D visualization, improved construction planning, and cost-effective solutions.',
              values: [24, 29, 34, 38, 45, 52, 58, 66, 74, 82, 90, 98],
              forecastFrom: 8
            }}
          />
        </section>

        <Timeline />

        <IosFaqSection />

        <div id='contact'>
          <MeadowRiseFooter
            name="Mu'jiza Engineering Designs"
            brandHref='#top'
            height='auto'
            heroHeight='clamp(420px, 50svh, 540px)'
            scrollParallax={false}
            mist={0.25}
            drift={0.25}
            heading={"Let's build your *next project*\ntogether."}
            subheading='UAE | INDIA • +971 56 454 9460 • info@mujizadesigns.ae'
            cta={{ label: 'Visit mujizadesigns.ae', href: 'https://mujizadesigns.ae/' }}
            tagline='The Art of Building Wonders — Consult, Plan, Design, Execute.'
            columns={[
              {
                title: 'Explore',
                links: [
                  { label: 'Services', href: '#services' },
                  { label: 'Core Disciplines', href: '#timeline' },
                  { label: 'Design Process', href: '#process' },
                  { label: 'Client Benefits', href: '#benefits' }
                ]
              },
              {
                title: 'Contact',
                links: [
                  { label: '+971 56 454 9460', href: 'tel:+971564549460' },
                  { label: 'info@mujizadesigns.ae', href: 'mailto:info@mujizadesigns.ae' },
                  { label: 'mujizadesigns@gmail.com', href: 'mailto:mujizadesigns@gmail.com' },
                  { label: 'mujizadesigns.ae', href: 'https://mujizadesigns.ae/' }
                ]
              }
            ]}
            socials={[
              { icon: 'linkedin', href: 'https://www.linkedin.com/company/mujiza-designs', label: 'LinkedIn' },
              { icon: 'instagram', href: 'https://instagram.com/Designs.mujiza', label: 'Instagram @Designs.mujiza' }
            ]}
            legal={[
              { label: 'Back to Top', href: '#top' },
              { label: 'Services', href: '/services' },
              { label: 'Policies', href: '/policies' },
              { label: 'mujizadesigns.ae', href: 'https://mujizadesigns.ae/' }
            ]}
          />
        </div>
      </div>
    </main>
  )
}
