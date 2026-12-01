import type { ComponentPropsWithoutRef } from 'react'
import { useMagnetic } from '../../lib/magnet'

type Props = ComponentPropsWithoutRef<'a'> & { strength?: number; maxPx?: number }

/** Link com leve efeito magnético (módulo central de cursor). Só desloca visualmente. */
export function MagneticAnchor({ strength, maxPx, ...rest }: Props) {
  const ref = useMagnetic<HTMLAnchorElement>({ strength, maxPx })
  return <a ref={ref} {...rest} />
}
