import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CaseStudy from '../components/CaseStudy'
import Logo from '../components/Logo'
import RecentTrack from '../components/RecentTrack'
import { scrambleElementOnce } from '../components/scrambleText'
import { contactLinks } from '../components/contactLinks'
import '../styles/Home.css'

function Home() {
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  // Title of the one open project, if any. The first one starts open.
  const [openTitle, setOpenTitle] = useState<string | null>('The Unforgettable Sound')

  const openProps = (title: string) => ({
    isOpen: openTitle === title,
    onToggle: () => setOpenTitle((current) => (current === title ? null : title)),
  })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Next frame, so a remount in between can't scramble it twice.
    const frame = window.requestAnimationFrame(() => {
      if (headingRef.current) scrambleElementOnce(headingRef.current)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <div className='home-page'>
      <header className='home-header'>
        <p className='home-header__name'>
          <Logo className='home-header__logo' />
          Karl Simmer
        </p>
        <p>Tallinn, Estonia</p>
      </header>

      <div className='home-intro'>
        <img className='home-intro__photo' src='/karl.jpg' alt='Karl Simmer' width={88} height={88} />
        <div>
          <h1 ref={headingRef}>Hello there explorer.</h1>
          <p>
            I'm Karl, a design engineer. I design products and design systems, and help build them in code, including for two <a href='https://www.lift99.co/walloffame' target='_blank' rel='noopener noreferrer'>#EstonianMafia</a> startups.
          </p>
        </div>
      </div>

      <div className='home-links'>
        {contactLinks.map(({ label, href }) => (
          <a
            key={label}
            className='home-links__pill'
            href={href}
            {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {label}
          </a>
        ))}
        <RecentTrack />
      </div>

      <section className='home-work' aria-label='Work'>
        <CaseStudy
          title='The Unforgettable Sound'
          {...openProps('The Unforgettable Sound')}
          tag='Mac app'
          description={[
            <>My own music files and Spotify in one Mac app.</>,
            <>It's connected to the <span>Last.fm API</span>: the app sends every song I finish there, and shows my top artists and songs from it.</>,
            <>There's also an iPhone app. It syncs albums from the Mac over the cable, plays them on its own, and works as a remote for the Mac on the same Wi-Fi.</>,
            <>Designed and built with <span>Claude Code</span>: native Swift, a web UI, and a WebGL visualizer that headbangs to the beat.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Design Engineer',
            },
            {
              label: 'Year',
              value: '2026',
            },
            {
              label: 'Built with',
              value: 'Swift, SwiftUI, WebGL, Last.fm API, Claude Code',
            },
          ]}
          media={[
            {
              layout: 'stack',
              images: [
                {
                  src: '/unforgettable-sound/albums.jpg',
                  alt: 'The Unforgettable Sound album library',
                },
                {
                  src: '/unforgettable-sound/visualizer-poster.jpg',
                  video: '/unforgettable-sound/visualizer.mp4',
                  alt: 'Visualizer: the glowing alien headbanging to the beat',
                },
              ],
            },
            {
              layout: 'grid-2',
              images: [
                {
                  src: '/unforgettable-sound/album.jpg',
                  alt: 'Album page',
                },
                {
                  src: '/unforgettable-sound/devices.jpg',
                  alt: 'iPod sync on the Devices page',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Moon Design System'
          {...openProps('Moon Design System')}
          tag='Design system'
          description={[
            <>Moon Design System is an open-source, multi-framework design system used across Figma, CSS, React, and LiveView.</>,
            <>I led the Figma-facing design system and built a central component and template library used by multiple products. My work included:</>,
            <>
              <ul>
                <li>Built an open-source design system with Figma, React, CSS, and LiveView.</li>
                <li>Created a React documentation site with live components and token previews.</li>
                <li>Drove adoption and workflow improvements across teams.</li>
              </ul>
            </>,
            <><Link to='/docs/moon'>Read case study</Link></>
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Lead Product Designer',
            },
            {
              label: 'Year',
              value: '2024-2025',
            },
            {
              label: 'GitHub',
              value: 'moondesignsystem',
              href: 'https://github.com/moondesignsystem',
            },
          ]}
          media={[
            {
              layout: 'stack',
              images: [
                {
                  src: '/moon/tokens.jpg',
                  alt: 'Tokens',
                },
              ],
            },
            {
              layout: 'grid-3',
              images: [
                {
                  src: '/moon/buttonproperties.jpg',
                  alt: 'Button properties',
                },
                {
                  src: '/moon/tagproperties.jpg',
                  alt: 'Tag properties',
                },
                {
                  src: '/moon/avatarproperties.jpg',
                  alt: 'Avatar properties',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/moon/variablesmanagement.jpg',
                  alt: 'Tag component',
                },
                {
                  src: '/moon/variables.jpg',
                  alt: 'Variables',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Fudy Order & Pay'
          {...openProps('Fudy Order & Pay')}
          tag='QR ordering'
          description={[
            <>I led the product design of a QR-ordering product for restaurants, bars and other venues.</>,
            <>Fudy was transitioning from a food delivery service, where customer and restaurant staff interactions were entirely online. With <span>Order & Pay</span>, we focused on creating an immediate, personal in-person dining experience.</>,
            <><Link to='/docs/fudy'>Read case study here</Link></>
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Lead Product Designer',
            },
            {
              label: 'Year',
              value: '2023-2024',
            },
            {
              label: 'Focus',
              value: 'QR ordering flows, Figma components, and white-label theming',
            },
          ]}
          media={[
            {
              layout: 'stack',
              images: [
                {
                  src: '/fudy/story-reference-1.jpg',
                  alt: 'Fudy Order & Pay',
                },
                {
                  src: '/fudy/story-reference-2.jpg',
                  alt: 'Fudy Order & Pay',
                },
                {
                  src: '/fudy/story-reference-3.jpg',
                  alt: 'Fudy Order & Pay',
                },
              ],
            },
            {
              layout: 'grid-3',
              images: [
                {
                  src: '/fudy/customer-interface.jpg',
                  alt: 'Customer interface',
                },
                {
                  src: '/fudy/ordering-flow.jpg',
                  alt: 'Ordering flow',
                },
                {
                  src: '/fudy/product-view.jpg',
                  alt: 'Product view',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/fudy/story-reference-4.jpg',
                  alt: 'Fudy Order & Pay',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Tempus'
          {...openProps('Tempus')}
          tag='DeFi'
          description={[
            <>Tempus operates in the Web3 space. I contributed as a contractor to three DeFi projects: Nostra, WenWin, and Raft.</>,
            <><span>Nostra</span> is a decentralized exchange for lending, borrowing and trading crypto. <span>WenWin</span> is a blockchain lottery on Ethereum network and <span>Raft</span> is a platform to deposit collateral and earn yield.</>,
            <>Web3 design was challenging since most UX patterns did not exist yet. I focused on incorporating gamification elements like token rewards while ensuring the interfaces remained intuitive for everyday users.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Product Designer',
            },
            {
              label: 'Year',
              value: '2022-2023',
            },
            {
              label: 'Focus',
              value: 'DeFi product design',
            },
          ]}
          media={[
            {
              images: [
                {
                  src: '/tempus/nostra.jpg',
                  alt: 'Nostra',
                },
                {
                  src: '/tempus/wenwin.jpg',
                  alt: 'WenWin',
                },
                {
                  src: '/tempus/raft.jpg',
                  alt: 'Raft',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Freya Foodbar'
          {...openProps('Freya Foodbar')}
          tag='Website'
          cover='/freya/menu.jpg'
          description={[
            <>Designed and implemented the website in WordPress using Elementor templates and reusable page structures.</>,
            <>Additionally, I built a dynamic daily menu system with <span>ACF</span> that supports separate menu structures for different audiences.</>,
            <>The setup lets staff manage menus from a central options page, while custom PHP logic filters the current week and hides past days automatically.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Designer and Developer',
            },
            {
              label: 'Year',
              value: '2024',
            },
            {
              label: 'Stack',
              value: 'WordPress, Elementor, ACF',
            },
          ]}
          media={[
            {
              images: [
                {
                  src: '/freya/functions.jpg',
                  alt: 'Function to display menu',
                },
                {
                  src: '/freya/acf.jpg',
                  alt: 'ACF plugin fields',
                },
                {
                  src: '/freya/menu.jpg',
                  alt: 'Front-end menu display',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Motiveer'
          {...openProps('Motiveer')}
          tag='Landing page'
          cover='/motiveer/creative-7.jpg'
          description={[
            <>Motiveer is an AI-powered employee development platform. I designed a landing page and created visual content with Midjourney.</>,
            <>I used the Niji 5 model for anime-driven, character-focused compositions that matched the brand direction.</>,
            <>With the UI design, I wanted Motiveer to feel lightweight and promising to visitors.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Designer',
            },
            {
              label: 'Year',
              value: '2023',
            },
            {
              label: 'Website',
              value: 'motiveer.eu',
              href: 'https://motiveer.eu',
            },
          ]}
          media={[
            {
              layout: 'grid-3',
              images: [
                {
                  src: '/motiveer/creative-1.jpg',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-2.jpg',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-3.jpg',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-4.jpg',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-5.jpg',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-6.jpg',
                  alt: 'AI creative',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/motiveer/creative-7.jpg',
                  alt: 'UI design',
                },
                {
                  src: '/motiveer/creative-8.jpg',
                  alt: 'UI design',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Fiizy'
          {...openProps('Fiizy')}
          tag='Fintech'
          description={[
            <>Fiizy worked on fintech products, primarily as a marketplace for financial products and services.</>,
            <>I was mainly doing UI design for lending applications in different markets, alongside coding and designing HTML emails.</>,
            <>Later, I contributed to Fiizy's shift into <span>Buy Now, Pay Later</span> by designing a checkout concept and a rebranded website for the product.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Designer',
            },
            {
              label: 'Year',
              value: '2019-2022',
            },
            {
              label: 'Website',
              value: 'fiizy.com',
              href: 'https://fiizy.com',
            },
          ]}
          media={[
            {
              layout: 'stack',
              images: [
                {
                  src: '/fiizy/bnpl.jpg',
                  alt: 'Buy now pay later',
                },
                {
                  src: '/fiizy/fiizy-pay.jpg',
                  alt: 'Fiizy Pay',
                },
              ],
            },
            {
              layout: 'grid-3',
              images: [
                {
                  src: '/fiizy/finzmo-1.jpg',
                  alt: 'Finzmo',
                },
                {
                  src: '/fiizy/finzmo-2.jpg',
                  alt: 'Finzmo',
                },
                {
                  src: '/fiizy/finzmo-3.jpg',
                  alt: 'Finzmo',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/fiizy/kasowo.jpg',
                  alt: 'Kasowo',
                },
                {
                  src: '/fiizy/medimas.jpg',
                  alt: 'Medimas',
                },
              ],
            },
          ]}
        />
      </section>
    </div>
  )
}

export default Home
