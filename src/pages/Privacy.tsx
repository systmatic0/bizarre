import PageHeader from '../components/PageHeader'
import '../styles/CaseStudyPage.css'

function Privacy() {
  return (
    <article className='home-page case-study-page'>
      <PageHeader returnsToPrevious />

      <div className='case-study-page__card'>
        <div className='case-study-page__title'>
          <h1>Privacy</h1>
        </div>

        <section>
          <p>
            I count visits to see if anyone looks at my work. There are no cookies, no ads and no profiles.
          </p>
        </section>

        <section>
          <h2>What is counted</h2>
          <p>
            Pages viewed, time of visit, the site you came from, approximate location, browser, device, screen size and language. Also clicks on links that leave the site, and on the modes in the variables playground.
          </p>
          <p>
            Your IP address is used for a moment to work out the location and an anonymous ID, which changes every day. It isn't saved with the statistics. If your browser sends Do Not Track, nothing is counted.
          </p>
        </section>

        <section>
          <h2>Who handles it</h2>
          <p>
            The statistics are kept by <a href='https://umami.is/privacy' target='_blank' rel='noopener noreferrer'>Umami</a>, in the EU, for six months. Umami and the site's host may also keep IP addresses in their security logs. The songs on the front page and the music page come from Last.fm, so your browser contacts them too.
          </p>
          <p>
            The legal basis is legitimate interest: knowing how the site is used.
          </p>
        </section>

        <section>
          <h2>Questions</h2>
          <p>
            I'm Karl Simmer, and I run this site. Write to <a href='mailto:karlsimmer@gmail.com'>karlsimmer@gmail.com</a> to ask about your data, object to its use or have it deleted. You can also complain to the Estonian <a href='https://www.aki.ee/en' target='_blank' rel='noopener noreferrer'>Data Protection Inspectorate</a>.
          </p>
        </section>
      </div>
    </article>
  )
}

export default Privacy
