'use client'

import { Suspense } from 'react'
import Brusha from '@/components/ui/brusha-illustration-studio-hero'
import StarMarquee from '@/components/ui/star-marquee'
import { Skiper47 } from '@/components/ui/skiper-carousel'
import FeaturesBlock from '@/components/ui/features-2'
import InkOrbitFeatures from '@/components/ui/ink-orbit-features'
import Timeline from '@/components/ui/timeline'
import MeadowRiseFooter from '@/components/ui/meadow-rise-footer'

export default function Home() {
  return (
    <Suspense fallback={null}>
    <main id='top' className='bg-[#f8f6f1] text-[#121212]'>
      <Brusha
        brand="Mu'jiza"
        navLinks={[
          { label: 'Services', href: '#services' },
          { label: 'Process', href: '#process' },
          { label: 'Contact', href: '#contact' }
        ]}
        copy={{
          headline: ['The Art of', 'Building Wonders'],
          description: [
            'Consult • Plan • Design • Execute.',
            'Multidisciplinary engineering & design from UAE to India.'
          ],
          navCta: { label: 'Get in touch', href: '#contact' },
          primaryCta: { label: 'Explore services', href: '#services' },
          secondaryCta: { label: 'Design process', href: '#process' }
        }}
      />

      <StarMarquee speedSeconds={15} />

      <section id='services' className='py-16 md:py-24'>
        <div className='mx-auto max-w-6xl px-6 text-center'>
          <p className='text-xs font-semibold tracking-[0.2em] text-[#d24b3e] uppercase'>
            Core Expertise
          </p>
          <h2
            className='mt-2 text-3xl font-bold tracking-tight md:text-5xl'
            style={{ fontFamily: 'var(--font-archivo), sans-serif' }}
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

      <FeaturesBlock />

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

      <div id='contact'>
        <MeadowRiseFooter
          name="Mu'jiza"
          heading={"Let's build your *next project*\ntogether."}
          subheading='UAE | INDIA • +971 56 454 9460 • info@mujizadesigns.ae • mujizadesigns@gmail.com'
          cta={{ label: 'Visit mujizadesigns.ae', href: 'https://mujizadesigns.ae/' }}
          tagline='The Art of Building Wonders — Consult, Plan, Design, Execute.'
          columns={[
            {
              title: 'Services',
              links: [
                { label: 'Civil & Infrastructure', href: '#services' },
                { label: 'Structural Engineering', href: '#services' },
                { label: 'MEP & 3D BIM', href: '#services' },
                { label: 'Mechanical Design', href: '#services' }
              ]
            },
            {
              title: 'Contact',
              links: [
                { label: '056 454 9460', href: 'tel:+971564549460' },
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
        />
      </div>
    </main>
    </Suspense>
  )
}
