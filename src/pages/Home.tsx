import { Link } from 'react-router-dom'
import CaseStudy from '../components/CaseStudy'
import PageHeader from '../components/PageHeader'
import ProjectTile from '../components/ProjectTile'
import RecentTrack from '../components/RecentTrack'
import { contactLinks, externalLink } from '../components/contactLinks'
import { projects } from './story/projects'
import '../styles/Home.css'

const SHOW_SITEMINDER = import.meta.env.DEV

function Home() {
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

      <section className='home-work' aria-label='Projects'>
        <div className='project-shelf'>
          {projects.map((project) => (
            <ProjectTile key={project.slug} project={project} />
          ))}
        </div>

        {SHOW_SITEMINDER && (
        <CaseStudy
          title='Website Builder'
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
          coverRow={['/moon/buttonproperties.webp', '/moon/tagproperties.webp', '/moon/avatarproperties.webp']}
          tag='Design System'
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
            <><Link className='case-study__read' to='/story/moon'>Read case study →</Link></>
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
          tag='Hospitality Tech'
          description={[
            <>I led the product design of a QR-ordering product for restaurants, bars and other venues.</>,
            <>Fudy was transitioning from a food delivery service, where customer and restaurant staff interactions were entirely online. With <span>Order & Pay</span>, we focused on creating an immediate, personal in-person dining experience.</>,
            <><Link className='case-study__read' to='/story/fudy'>Read case study →</Link></>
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
                  src: '/fudy/story-reference-2-wide.webp',
                  alt: 'Fudy Order & Pay',
                },
                {
                  src: '/fudy/story-reference-4-wide.webp',
                  alt: 'Fudy Order & Pay',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Freya Foodbar'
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
                  position: 'top',
                  alt: 'Function to display menu',
                },
                {
                  src: '/freya/acf-crop.webp',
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
          title='Tempus'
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
                  src: '/tempus/nostra-laptop.webp',
                  alt: 'Nostra',
                },
                {
                  src: '/tempus/wenwin-wide.webp',
                  alt: 'WenWin',
                },
                {
                  src: '/tempus/raft-wide.webp',
                  alt: 'Raft',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Guidem'
          tag='Learning App'
          description={[
            <>Guidem is an app for learning and teaching new skills through videos and small tasks. I designed all of it, along with its design system of text styles, components and icons. The app was never launched.</>,
            <>Learners pick a topic, follow a journey of videos day by day, and keep track of it in a calendar.</>,
            <>Teachers record, trim and arrange videos right in the app and build their own journeys. A strict journey sets the days for the viewer, others can be watched at any pace.</>,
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
              value: 'Mobile app, video tools, design system',
            },
          ]}
          media={[
            {
              images: [
                {
                  src: '/guidem/learn.webp',
                  alt: 'Three screens for learners: a cooking video, the overview of a journey and the calendar',
                },
                {
                  src: '/guidem/teach.webp',
                  alt: 'Three screens for teachers: recording a selfie video, editing the video and creating a journey',
                },
                {
                  src: '/guidem/search.webp',
                  alt: 'Three search screens: suggested journeys, recent searches and the journeys found',
                },
                {
                  src: '/guidem/organize.webp',
                  alt: 'A profile with videos and journeys, picking a photo from the library and adding a video to a folder',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Motiveer'
          tag='HR Tech'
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
              layout: 'grid-3x2',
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
              ],
            },
          ]}
        />

        <CaseStudy
          title='Unified Wallet'
          tag='Personal Concept'
          description={[
            <>People keep their money in many places: a bank, Revolut, Kraken for crypto, Lightyear for stocks, OpenSea for NFTs. Each has its own app. I designed one that brings them together through open banking.</>,
            <>The main idea is <span>custom dashboards</span>. You put together your own view from lists, graphs and goals, like all cash accounts on one and this month's payouts on another. Grafana was a big inspiration.</>,
            <>It's a personal project, and I did it all myself, from the idea to the Figma prototype.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Product Designer',
            },
            {
              label: 'Year',
              value: '2022',
            },
            {
              label: 'Focus',
              value: 'Mobile app, data visualization, prototyping',
            },
          ]}
          media={[
            {
              images: [
                {
                  src: '/wallet/home.webp',
                  video: [{ src: '/wallet/home.mp4', type: 'video/mp4' }],
                  alt: 'Three phones in use: a finger moves along the graph of total assets, a tap on Kraken opens its list of crypto, and the dashboards switch between investing, cash and payouts',
                },
                {
                  src: '/wallet/dashboards.webp',
                  alt: 'Three custom dashboards: investing, cash and payouts',
                },
                {
                  src: '/wallet/new.webp',
                  alt: 'Adding a new wallet, making a new dashboard from presets, and the app settings',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Fiizy Pay'
          tag='Fintech'
          description={[
            <>After years of loan marketplaces, Fiizy moved into <span>Buy Now, Pay Later</span>. I designed the checkout and, with another designer, a new landing page for it.</>,
            <>Fiizy Pay had to fit into any store's checkout and still stand out from the rest of the page. Time was short, so I studied Klarna and Afterpay and built on patterns people already knew.</>,
            <>The landing page started with pencil and paper on a kitchen table. We wanted it light and colorful, unlike most pages in finance.</>,
          ]}
          meta={[
            {
              label: 'Role',
              value: 'Designer',
            },
            {
              label: 'Year',
              value: '2022',
            },
            {
              label: 'Website',
              value: 'fiizy.com',
              href: 'https://fiizy.com',
            },
          ]}
          media={[
            {
              images: [
                {
                  src: '/fiizy/pay-checkout.webp',
                  alt: 'Paying in a bike store with Fiizy Pay: the monthly price on the product page, the payment choice at checkout and the confirmed order',
                },
                {
                  src: '/fiizy/bnpl.webp',
                  backdrop: '#f0f0f0',
                  alt: 'Checkout flow in four steps: split the cost, choose how to pay, search for offers, success',
                },
                {
                  src: '/fiizy/fiizy-pay.webp',
                  alt: 'Fiizy Pay landing page',
                },
              ],
            },
          ]}
        />

        <CaseStudy
          title='Finzmo'
          coverRow={['/fiizy/finzmo-1.webp', '/fiizy/finzmo-2.webp', '/fiizy/finzmo-3.webp']}
          tag='Fintech'
          description={[
            <>Finzmo was one of Fiizy's loan marketplaces. People could compare offers from several lenders, instead of being sent straight to one.</>,
            <>At Fiizy I was mainly doing UI design for lending applications in different markets, alongside coding and designing HTML emails.</>,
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
              value: 'finzmo.com',
              href: 'https://finzmo.com/',
            },
          ]}
          media={[
            {
              layout: 'grid-3',
              images: [
                {
                  src: '/fiizy/finzmo-1.webp',
                  position: 'top',
                  alt: 'Finzmo',
                },
                {
                  src: '/fiizy/finzmo-2.webp',
                  position: 'top',
                  alt: 'Finzmo',
                },
                {
                  src: '/fiizy/finzmo-3.webp',
                  position: 'top',
                  alt: 'Finzmo',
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
