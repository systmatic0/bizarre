import { useState, type CSSProperties } from 'react'
import { track } from '../../analytics'
import { modeOptions, resolve, type Collection, type Modes } from './resolve'
import '../../styles/VariableModesPlayground.css'

const samples: Record<string, { icon: string; alert: string }> = {
  Neutral: { icon: 'bell', alert: 'No new notifications' },
  Accent: { icon: 'rocket', alert: 'Version 2.0 is live' },
  Danger: { icon: 'cross-circled', alert: 'Payment failed' },
  Caution: { icon: 'exclamation-triangle', alert: 'Storage almost full' },
  Attention: { icon: 'exclamation-circled', alert: 'Verify your email' },
  Success: { icon: 'check-circled', alert: 'Changes saved' },
  Info: { icon: 'info-circled', alert: 'Maintenance on Sunday' },
  Discover: { icon: 'question-mark-circled', alert: 'Try keyboard shortcuts' },
}

const traced: { label: string; collection: Collection; name: string }[] = [
  { label: 'Background', collection: 'Variant', name: 'Background' },
  { label: 'Text', collection: 'Variant', name: 'Text' },
  { label: 'Border', collection: 'Variant', name: 'Border' },
  { label: 'Stroke', collection: 'Variant', name: 'Stroke' },
  { label: 'Padding', collection: 'Scale', name: 'Padding' },
  { label: 'Gap', collection: 'Scale', name: 'Gap' },
  { label: 'Radius', collection: 'Scale', name: 'Radius' },
]

function getStyle(modes: Modes) {
  const variant = (name: string) => resolve('Variant', name, modes).value
  const scale = (name: string) => resolve('Scale', name, modes).value
  return {
    '--vm-surface': resolve('Context', 'Surface/Primary', modes).value,
    '--vm-background': variant('Background'),
    '--vm-text': variant('Text'),
    '--vm-icon': variant('Icon'),
    '--vm-border': variant('Border'),
    '--vm-stroke': variant('Stroke'),
    '--vm-font-size': scale('Label/Font size'),
    '--vm-line-height': scale('Label/Line height'),
    '--vm-icon-size': scale('Icon/Size'),
    '--vm-gap': scale('Gap'),
    '--vm-padding': scale('Padding'),
    '--vm-radius': scale('Radius'),
  } as CSSProperties
}

function VariableModesPlayground() {
  const [modes, setModes] = useState<Modes>({ Color: 'Dark', Context: 'Success', Variant: 'Surface', Scale: 'Medium' })
  const sample = samples[modes.Context]
  const iconMask = `url('/contextual-variable-system/icons/${sample.icon}.svg')`

  const attributes = Object.entries(modes)
    .map(([collection, mode]) => `data-${collection.toLowerCase()}="${mode.toLowerCase()}"`)
    .join(' ')

  return (
    <div className='variable-modes'>
      <div className='variable-modes__pickers'>
        {(Object.keys(modeOptions) as (keyof Modes)[]).map((collection) => (
          <div key={collection} className='variable-modes__picker' role='group' aria-label={`${collection} mode`}>
            <span aria-hidden='true'>{collection}</span>
            <div>
              {modeOptions[collection].map((mode) => (
                <button
                  key={mode}
                  type='button'
                  aria-pressed={modes[collection] === mode}
                  onClick={() => {
                    setModes({ ...modes, [collection]: mode })
                    track('Playground', { [collection]: mode })
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className='variable-modes__preview' style={getStyle(modes)}>
        <div className='variable-modes__alert'>
          <i style={{ maskImage: iconMask }} aria-hidden='true' />
          {sample.alert}
        </div>
      </div>

      <dl className='variable-modes__trace'>
        {traced.map(({ label, collection, name }) => {
          const { path, value } = resolve(collection, name, modes)
          return (
            <div key={label}>
              <dt>{label}</dt>
              <dd className='variable-modes__path'>
                {path.map((token, index) => (
                  <span key={token}>
                    {index > 0 && (
                      <svg viewBox='0 0 10 8' role='img' aria-label='points to'>
                        <path d='M0 4h9M6 1l3 3-3 3' />
                      </svg>
                    )}
                    <code>{token}</code>
                  </span>
                ))}
              </dd>
              <dd>
                {value.startsWith('#') && <i style={{ background: value }} aria-hidden='true' />}
                {value}
              </dd>
            </div>
          )
        })}
      </dl>

      <pre className='variable-modes__code'>
        <code>{`<div class="alert" ${attributes}>
  <i class="icon-${sample.icon}"></i>
  ${sample.alert}
</div>`}</code>
      </pre>
    </div>
  )
}

export default VariableModesPlayground
