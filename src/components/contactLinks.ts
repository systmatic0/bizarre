export const contactLinks = [
  { label: 'Email', href: 'mailto:karlsimmer@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/systmatic0' },
  { label: 'Figma', href: 'https://www.figma.com/@kungfury' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/karlsimmer/' },
]

export const externalLink = (href: string) => (href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })
