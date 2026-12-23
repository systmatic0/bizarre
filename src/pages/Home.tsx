import { useState } from 'react'
import { Link } from 'react-router-dom'
import CaseStudy from '../components/CaseStudy'
import Logo from '../components/Logo'
import HeaderNav from '../components/HeaderNav'
import RecentTrack from '../components/RecentTrack'
import { contactLinks } from '../components/contactLinks'
import '../styles/Home.css'

// The Website Builder case study is only shown while developing: the live
// site leaves it out, and the build leaves out its files (vite.config.ts).
const SHOW_SITEMINDER = import.meta.env.DEV

function Home() {
  // Title of the one open project, if any. The music app starts open.
  const [openTitle, setOpenTitle] = useState<string | null>('The Unforgettable Sound')

  const openProps = (title: string) => ({
    isOpen: openTitle === title,
    onToggle: () => setOpenTitle((current) => (current === title ? null : title)),
  })

  return (
    <div className='home-page'>
      <header className='home-header'>
        <p className='home-header__name'>
          <Logo className='home-header__logo' />
          Karl Simmer
        </p>
        <HeaderNav />
      </header>

      <div className='home-intro'>
        <img className='home-intro__photo' src='/karl.jpg' alt='Karl Simmer' width={88} height={88} />
        <div>
          <h1>Hello there explorer.</h1>
          <p>
            I'm Karl, a design engineer. I design products and design systems, and help build them in code, including for two <a href='https://www.lift99.co/walloffame' target='_blank' rel='noopener noreferrer'>#EstonianMafia</a> startups.
          </p>
          <p>
            Right now I'm Lead Product Designer at <a href='https://www.siteminder.com' target='_blank' rel='noopener noreferrer'>SiteMinder</a>.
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
        {SHOW_SITEMINDER && (
        <CaseStudy
          title='Website Builder'
          {...openProps('Website Builder')}
          tag='B2B SaaS'
          description={[
            <>SiteMinder's website builder for small independent hotels, rebuilt from scratch and connected to the Little Hotelier booking engine, so guests book direct instead of through OTAs.</>,
            <>I designed the hotelier side end to end. Onboarding writes the first version of the site from three questions and the property data SiteMinder already has. In the page editor you change text right on the page and add sections from a library. Around it sit the theme settings, plus the extranet pages for publishing, domains and translations.</>,
            <>Most of the design work happened in working prototypes rather than static screens. I built them with <span>Claude Code</span> in SiteMinder's prototyping environment, using the real SUI components, across close to 20 versions of the editor, onboarding and extranet. Figma held the components and handoff specs, FigJam the flows, and a documentation repo the research, personas and decisions behind them.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Lead Product Designer',
            },
            {
              label: 'Year',
              value: '2026',
            },
            {
              label: 'Built with',
              value: 'Figma, Vue, SUI, Claude Code',
            },
          ]}
          media={[
            {
              layout: 'stack',
              images: [
                {
                  src: '/website-builder/editor-still.webp',
                  // The larger size only for wide, sharp screens; AV1 where it plays, H.264 elsewhere.
                  video: [
                    { src: '/website-builder/editor-2400-av1.mp4', type: 'video/mp4; codecs="av01.0.12M.08"', media: '(min-width: 641px) and (min-resolution: 1.5dppx)' },
                    { src: '/website-builder/editor-2400-h264.mp4', type: 'video/mp4', media: '(min-width: 641px) and (min-resolution: 1.5dppx)' },
                    { src: '/website-builder/editor-1440-av1.mp4', type: 'video/mp4; codecs="av01.0.08M.08"' },
                    { src: '/website-builder/editor-1440-h264.mp4', type: 'video/mp4' },
                  ],
                  position: 'top',
                  alt: 'Page editor: choosing which blocks a section shows, typing its body text in place, picking its layout and moving it down the page; then in theme settings, switching fonts, corner radius and a dark theme',
                },
              ],
            },
          ]}
        />

        )}

        <CaseStudy
          title='The Unforgettable Sound'
          {...openProps('The Unforgettable Sound')}
          coverRow={['/unforgettable-sound/visualizer-desktop-1100.webp', '/unforgettable-sound/fmode-1100.webp']}
          tag='Side project'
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
                  src: '/unforgettable-sound/playing-960.webp',
                  srcSet: '/unforgettable-sound/playing-960.webp 960w, /unforgettable-sound/playing-1600.webp 1600w',
                  alt: 'An album page with its songs, times and play counts, one of them playing',
                },
                {
                  src: '/unforgettable-sound/albums-960.webp',
                  srcSet: '/unforgettable-sound/albums-960.webp 960w, /unforgettable-sound/albums-1600.webp 1600w',
                  alt: 'The album library, with the playing album marked',
                },
              ],
            },
            {
              layout: 'grid-2',
              images: [
                {
                  src: '/unforgettable-sound/visualizer-desktop-1100.webp',
                  isVisualizer: true,
                  onDesktop: true,
                  alt: 'Visualizer: the glowing alien headbanging to the beat in its window on the Mac desktop, looking toward the cursor',
                },
                {
                  src: '/unforgettable-sound/fmode-1100.webp',
                  alt: 'A small window with just the playing song: its cover, details, what plays next and the controls',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Moon Design System'
          {...openProps('Moon Design System')}
          coverRow={['/moon/buttonproperties.jpg', '/moon/tagproperties.jpg', '/moon/avatarproperties.jpg']}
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
                  src: '/moon/tokens.jpg',
                  alt: 'Tokens',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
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
          tag='Hospitality tech'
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
          tag='Web3'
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
          tag='WordPress'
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
          tag='HR tech'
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
