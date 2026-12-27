import type { Project } from '../../components/ProjectTile'

export const unforgettableSound: Project = {
  slug: 'unforgettable-sound',
  title: 'The Unforgettable Sound',
  tag: 'MacOS & iOS',
  cover: [
    {
      src: '/unforgettable-sound/visualizer-desktop-1100.webp',
      isVisualizer: true,
      alt: 'Visualizer: the glowing alien headbanging to the beat in its window on the Mac desktop, looking toward the cursor',
    },
    {
      src: '/unforgettable-sound/fmode-1100.webp',
      alt: 'A small window with just the playing song: its cover, details, what plays next and the controls',
    },
  ],
  screens: [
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
}

export const elsewhere: Project = {
  slug: 'elsewhere',
  title: 'Elsewhere',
  tag: 'Garmin Watch Face',
  cover: [
    {
      src: '/elsewhere/day-still.webp',
      video: [{ src: '/elsewhere/day.mp4', type: 'video/mp4' }],
      alt: 'Two watch faces side by side, a bog and a snowy forest, going through one day: the sun crosses the sky, then the moon, while steps and intensity minutes go up and body battery goes down',
    },
  ],
}

export const contextualVariables: Project = {
  slug: 'contextual-variable-system',
  title: 'Contextual Variables',
  tag: 'Design Tokens',
  cover: [
    {
      src: '/contextual-variable-system/context-wide.webp',
      alt: 'Context collection: surface variables pointing to indigo in Accent, red in Danger and orange in Caution',
    },
  ],
}

export const projects = [unforgettableSound, elsewhere, contextualVariables]
