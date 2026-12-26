import { useState } from 'react'
import { Link } from 'react-router-dom'
import CaseStudy from '../components/CaseStudy'
import PageHeader from '../components/PageHeader'
import RecentTrack from '../components/RecentTrack'
import { contactLinks, externalLink } from '../components/contactLinks'
import '../styles/Home.css'

const SHOW_SITEMINDER = import.meta.env.DEV

function Home() {
  const [openTitle, setOpenTitle] = useState<string | null>(null)

  const openProps = (title: string) => ({
    isOpen: openTitle === title,
    onToggle: () => setOpenTitle((current) => (current === title ? null : title)),
  })

  return (
    <div className='home-page'>
      <PageHeader hasBack={false} />

      <div className='home-intro'>
        <div className='home-intro__photo shiny-edge'>
          <img src='/karl-profile.webp' alt='Karl Simmer' width={88} height={88} />
        </div>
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
            {...externalLink(href)}
          >
            {label}
          </a>
        ))}
        <RecentTrack />
      </div>

      <section className='home-work' aria-labelledby='personal-title'>
        <h2 id='personal-title' className='home-section__title'>Personal</h2>
        <div className='home-personal'>
          <CaseStudy
            title='The Unforgettable Sound'
            {...openProps('The Unforgettable Sound')}
            coverRow={['/unforgettable-sound/visualizer-desktop-1100.webp', '/unforgettable-sound/fmode-1100.webp']}
            tag='Mac app'
            description={[
              <>My own music files and Spotify in one Mac app.</>,
              <>It's connected to the <span>Last.fm API</span>: the app sends every song I finish there, and shows my top artists and songs from it.</>,
              <>There's also an iPhone app. It syncs albums from the Mac over the cable, plays them on its own, and works as a remote for the Mac on the same Wi-Fi.</>,
              <>Designed and built with <span>Claude Code</span>: native Swift, a web UI, and a WebGL visualizer that headbangs to the beat.</>,
              <>It's all on <a href='https://github.com/systmatic0/the-unforgettable-sound' target='_blank' rel='noopener noreferrer'>GitHub</a>. Have a look, fork it, make it yours.</>,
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
            title='Garmin Watch Face'
            {...openProps('Garmin Watch Face')}
            tag='Watch face'
            description={[
              <>Elsewhere is a watch face for my Garmin Instinct 2X, with small pixel places to choose from. So far there are two: an Estonian bog with a hammock, and a snowy forest with a bonfire.</>,
              <>The sun and moon follow the real sky. Day and night change when they do outside, and after sunset the moon comes out in its actual phase.</>,
              <>The screen is 176 × 176 pixels, each either black or white, so all the light and mist is dithering. When I raise my wrist, the snow falls, the fire burns and the hammock swings for about ten seconds, then everything holds still to save the battery.</>,
              <>The round window holds steps, body battery and the week's intensity minutes, and rearranges itself as the numbers grow. Every number except the time can be swapped for another Garmin metric, like heart rate, distance or altitude.</>,
              <>The artwork is written in Python: a script draws every pixel, from the pine trees to the digits.</>,
              <>Designed and built with <span>Claude Code</span>, with Monkey C on the watch. It's all on <a href='https://github.com/systmatic0/garmin-watch-faces' target='_blank' rel='noopener noreferrer'>GitHub</a>.</>,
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
                value: 'Monkey C, Garmin Connect IQ, Python, Claude Code',
              },
            ]}
            media={[
              {
                layout: 'stack',
                images: [
                  {
                    src: '/elsewhere/day-still.webp',
                    video: [{ src: '/elsewhere/day.mp4', type: 'video/mp4' }],
                    alt: 'Two watch faces side by side, a bog and a snowy forest, going through one day: the sun crosses the sky, then the moon, while steps and intensity minutes go up and body battery goes down',
                  },
                ],
              },
            ]}
          />
        </div>
      </section>

      <section className='home-work' aria-labelledby='work-title'>
        <h2 id='work-title' className='home-section__title'>Work</h2>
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
          title='Moon Design System'
          {...openProps('Moon Design System')}
          coverRow={['/moon/buttonproperties.webp', '/moon/tagproperties.webp', '/moon/avatarproperties.webp']}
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
            <><Link className='case-study__read' to='/docs/moon'>Read case study →</Link></>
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
                  src: '/moon/buttonproperties.webp',
                  alt: 'Button properties',
                },
                {
                  src: '/moon/tagproperties.webp',
                  alt: 'Tag properties',
                },
                {
                  src: '/moon/avatarproperties.webp',
                  alt: 'Avatar properties',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/moon/tokens.webp',
                  alt: 'Tokens',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/moon/variables.webp',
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
            <><Link className='case-study__read' to='/docs/fudy'>Read case study →</Link></>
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
                  src: '/fudy/story-reference-1.webp',
                  alt: 'Fudy Order & Pay',
                },
                {
                  src: '/fudy/story-reference-2.webp',
                  alt: 'Fudy Order & Pay',
                },
              ],
            },
            {
              layout: 'grid-3',
              images: [
                {
                  src: '/fudy/customer-interface.webp',
                  alt: 'Customer interface',
                },
                {
                  src: '/fudy/ordering-flow.webp',
                  alt: 'Ordering flow',
                },
                {
                  src: '/fudy/product-view.webp',
                  alt: 'Product view',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/fudy/story-reference-4.webp',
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
                  src: '/tempus/nostra.webp',
                  alt: 'Nostra',
                },
                {
                  src: '/tempus/wenwin.webp',
                  alt: 'WenWin',
                },
                {
                  src: '/tempus/raft.webp',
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
          cover='/freya/menu.webp'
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
                  src: '/freya/functions.webp',
                  alt: 'Function to display menu',
                },
                {
                  src: '/freya/acf.webp',
                  alt: 'ACF plugin fields',
                },
                {
                  src: '/freya/menu.webp',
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
          cover='/motiveer/creative-7.webp'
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
                  src: '/motiveer/creative-1.webp',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-2.webp',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-3.webp',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-4.webp',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-5.webp',
                  alt: 'AI creative',
                },
                {
                  src: '/motiveer/creative-6.webp',
                  alt: 'AI creative',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/motiveer/creative-7.webp',
                  alt: 'UI design',
                },
                {
                  src: '/motiveer/creative-8.webp',
                  alt: 'UI design',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Fiizy'
          {...openProps('Fiizy')}
          coverRow={['/fiizy/finzmo-1.webp', '/fiizy/finzmo-2.webp', '/fiizy/finzmo-3.webp']}
          coverAspect='3375 / 2436'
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
                  src: '/fiizy/bnpl.webp',
                  alt: 'Buy now pay later',
                },
                {
                  src: '/fiizy/fiizy-pay.webp',
                  alt: 'Fiizy Pay',
                },
              ],
            },
            {
              layout: 'grid-3',
              images: [
                {
                  src: '/fiizy/finzmo-1.webp',
                  alt: 'Finzmo',
                },
                {
                  src: '/fiizy/finzmo-2.webp',
                  alt: 'Finzmo',
                },
                {
                  src: '/fiizy/finzmo-3.webp',
                  alt: 'Finzmo',
                },
              ],
            },
            {
              layout: 'stack',
              images: [
                {
                  src: '/fiizy/kasowo.webp',
                  alt: 'Kasowo',
                },
                {
                  src: '/fiizy/medimas.webp',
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
