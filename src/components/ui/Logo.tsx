interface LogoProps {
  className?: string
  animated?: boolean
  /** Mostra apenas a barra dupla II com o V reduzido. */
  title?: string
}

/** Assinatura VII: um V recortado e duas barras, a última em vinho. */
export function Logo({ className, animated = false, title = 'VII' }: LogoProps) {
  const bar = (x: number, fill: string, i: number) => (
    <rect
      x={x}
      y={0}
      width={14}
      height={64}
      className={animated ? 'bar-rise' : undefined}
      style={{ fill, ...(animated ? { animationDelay: `${0.25 + i * 0.12}s` } : {}) }}
    />
  )

  return (
    <svg viewBox="0 0 110 64" className={className} role="img" aria-label={title} fill="none">
      <polygon points="0,0 14,0 28,44 42,0 56,0 35,64 21,64" style={{ fill: 'var(--color-bone)' }} />
      {bar(70, 'var(--color-bone)', 0)}
      {bar(96, 'var(--color-wine)', 1)}
    </svg>
  )
}
