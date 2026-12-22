import { Children, isValidElement, type Ref } from 'react'
import { Button as HeroButton } from '@heroui/react/button'
import { Link as HeroLink } from '@heroui/react/link'
import { Link as RouterLink, useHref, type LinkProps as RouterLinkProps } from 'react-router'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/core/utils/cn'

export const buttonVariants = cva('button', {
  variants: {
    variant: {
      primary: 'button-primary',
      secondary: 'button-secondary',
      quiet: 'button-quiet',
    },
    size: {
      default: '',
      small: 'button-small',
    },
  },
  defaultVariants: { variant: 'primary', size: 'default' },
})

export type ButtonProps = Omit<React.ComponentProps<typeof HeroButton>, 'variant' | 'size'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({
  className,
  variant = 'primary',
  size = 'default',
  asChild = false,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className)
  const child = asChild ? Children.only(props.children) : null
  const routeChild = isValidElement<RouterLinkProps>(child) && typeof child.props.to === 'string' ? child : null
  const childHref = useHref(routeChild?.props.to ?? '/')

  if (routeChild) {
    return (
      <HeroLink
        href={childHref}
        className={classes}
        render={(renderProps) => {
          const { ref, ...anchorProps } = renderProps
          return <RouterLink {...anchorProps} ref={ref as Ref<HTMLAnchorElement>} {...routeChild.props} className={cn(classes, routeChild.props.className)} />
        }}
      />
    )
  }

  return <HeroButton {...props} variant={variant === 'quiet' ? 'tertiary' : variant ?? 'primary'} size={size === 'small' ? 'sm' : 'md'} className={classes} />
}
