import { Link as HeroLink } from '@heroui/react/link'
import type { ComponentProps, Ref } from 'react'
import { Link as RouterLink, useHref, useLocation, matchPath, type LinkProps as RouterLinkProps } from 'react-router'
import { cn } from '@/core/utils/cn'

type AppLinkProps = RouterLinkProps
type AnchorProps = ComponentProps<typeof HeroLink>

export function Anchor(props: AnchorProps) {
  return <HeroLink {...props} />
}

export function Link({ to, className, ...props }: AppLinkProps) {
  const href = useHref(to)

  return (
    <HeroLink
      href={href}
      className={className}
      render={(renderProps) => {
        const { ref, ...anchorProps } = renderProps
        return <RouterLink {...anchorProps} ref={ref as Ref<HTMLAnchorElement>} {...props} to={to} className={cn(renderProps.className, className)} />
      }}
    />
  )
}

type AppNavLinkProps = Omit<AppLinkProps, 'to'> & { to: string; end?: boolean }

export function NavLink({ to, end = false, className, ...props }: AppNavLinkProps) {
  const location = useLocation()
  const isActive = Boolean(matchPath({ path: to, end }, location.pathname))

  return <Link {...props} to={to} aria-current={isActive ? 'page' : undefined} className={cn(className, isActive && 'is-active')} />
}
