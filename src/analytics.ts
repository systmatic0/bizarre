// Website ID from Umami Cloud. It is public, so it can live in the code.
// Nothing is loaded or sent while this is empty.
const WEBSITE_ID: string = '294de932-7908-458c-b501-fd26713da598'

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void }
  }
}

/** Visits without cookies. Page changes are tracked by the script itself. */
export function startAnalytics() {
  if (!WEBSITE_ID) return

  const script = document.createElement('script')
  script.defer = true
  script.src = 'https://cloud.umami.is/script.js'
  script.dataset.websiteId = WEBSITE_ID
  // Local and preview builds don't count.
  script.dataset.domains = 'bizarrelabs.one,www.bizarrelabs.one'
  script.dataset.doNotTrack = 'true'
  // A new anonymous ID every day, so nobody is followed from one day to the next.
  script.dataset.saltRotation = 'daily'
  document.head.append(script)

  document.addEventListener('click', trackLink)
}

/** Links that leave the site or open a file. Umami's own link attributes would reload the page. */
function trackLink(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest('a') : null
  const isPageLink = link?.origin === location.origin && !/\.\w+$/.test(link.pathname)
  if (!link?.href || isPageLink) return
  // The label and not the address, which for Email would be the address itself.
  track('Link', { label: link.textContent.trim() })
}

export function track(event: string, data?: Record<string, string>) {
  window.umami?.track(event, data)
}
