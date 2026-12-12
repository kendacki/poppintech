import { icons, type IconName } from '../icons'

type Size = 'sm' | 'md' | 'lg'

const sizeClass: Record<Size, string> = {
  sm: 'icon-sm',
  md: 'icon-md',
  lg: 'icon-lg',
}

export function Icon({ name, size = 'md' }: { name: IconName; size?: Size }) {
  return (
    <span
      className={`icon ${sizeClass[size]}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  )
}
