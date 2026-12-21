import '../styles/CaseStudy.css'

export type CaseStudyMetaItem = {
  label: string
  value: string
  href?: string
}

// Role, year and so on, side by side.
function CaseStudyMeta({ items }: { items: CaseStudyMetaItem[] }) {
  return (
    <dl className='case-study__meta'>
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>
            {item.href ? (
              <a href={item.href} target='_blank' rel='noopener noreferrer'>
                {item.value}
              </a>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default CaseStudyMeta
