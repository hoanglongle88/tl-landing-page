type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  description?: string
  variant?: 'default' | 'inverse'
}

export function SectionHeading({ id, eyebrow, title, description, variant = 'default' }: SectionHeadingProps) {
  return (
    <div className={`section-heading${variant === 'inverse' ? ' section-heading-dark' : ''}`}>
      <p className="eyebrow"><span aria-hidden="true" />{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  )
}
