import { projects } from './projects'

/** Every story in front page order. "Next" goes through them all and starts over after the last. */
const stories = [
  ...projects.map(({ slug, title }) => ({ slug, title })),
  { slug: 'moon', title: 'Moon Design System' },
  { slug: 'fudy', title: 'Fudy Order & Pay' },
]

export function getNextStory(slug: string) {
  const index = stories.findIndex((story) => story.slug === slug)
  return stories[(index + 1) % stories.length]
}
