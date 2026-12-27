import tokens from './tokens.json'

export type Collection = keyof typeof tokens
export type Modes = { Color: string; Context: string; Variant: string; Scale: string }

type Values = Record<string, string | number>

export const modeOptions: Record<keyof Modes, string[]> = {
  Color: tokens.Color.modes,
  // Accent goes last: it is about emphasis, the others carry a message.
  Context: [...tokens.Context.modes.filter((mode) => mode !== 'Accent'), 'Accent'],
  Variant: tokens.Variant.modes,
  Scale: tokens.Scale.modes,
}

/** Same names as in tokens.css: Context, 'Surface/Accent Soft' becomes --context-surface-accent-soft. */
function toToken(collection: Collection, variable: string) {
  return `--${`${collection}/${variable}`.toLowerCase().replace(/[/\s]+/g, '-')}`
}

/** Follows a variable through its aliases, the way Figma does, and keeps every step. */
export function resolve(collection: Collection, name: string, modes: Modes) {
  const path: string[] = []
  let next: [Collection, string] | null = [collection, name]
  let value: string | number = ''

  while (next) {
    const [from, variable]: [Collection, string] = next
    const mode: string = from === 'Number' ? 'Default' : modes[from]
    path.push(toToken(from, variable))
    value = (tokens[from].variables as Record<string, Values>)[variable][mode]
    const alias: RegExpMatchArray | null = String(value).match(/^\{([^:]+):(.+)\}$/)
    next = alias ? [alias[1] as Collection, alias[2]] : null
  }

  return { path, value: typeof value === 'number' ? `${value}px` : value }
}
