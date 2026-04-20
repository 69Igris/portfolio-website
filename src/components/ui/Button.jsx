import { createElement } from 'react'
import { cn } from '../../utils/cn'

const variantStyles = {
  primary: 'button-primary',
  ghost: 'button-ghost',
}

function Button({ as = 'button', variant = 'primary', className, children, ...props }) {
  return createElement(
    as,
    {
      className: cn(
        variantStyles[variant] ?? variantStyles.primary,
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950',
        className,
      ),
      ...props,
    },
    children,
  )
}

export default Button