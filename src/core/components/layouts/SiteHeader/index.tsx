import { useEffect, useRef, useState, type FocusEvent, type MouseEvent, type KeyboardEvent } from 'react'
import { ChevronDown, MoveUpRight } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { Button } from '@/core/components/atoms/Button'
import { productCategories } from '@/core/constants/company'

const links = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Giới thiệu', to: '/gioi-thieu' },
  { label: 'Sản phẩm', to: '/san-pham' },
  { label: 'Liên hệ', to: '/lien-he' },
]

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.closest('details')?.removeAttribute('open')
}

function ProductNavigationItem({ mobile = false }: { mobile?: boolean }) {
  const [open, setOpen] = useState(false)
  const pinnedOpen = useRef(false)
  const wrapper = useRef<HTMLDivElement>(null)
  const panelId = mobile ? 'mobile-product-categories' : 'desktop-product-categories'

  useEffect(() => {
    if (!open) return
    function onDocumentPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) {
        setOpen(false)
        pinnedOpen.current = false
      }
    }
    document.addEventListener('pointerdown', onDocumentPointerDown)
    return () => document.removeEventListener('pointerdown', onDocumentPointerDown)
  }, [open])

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (!wrapper.current?.contains(event.relatedTarget as Node | null)) {
      setOpen(false)
      pinnedOpen.current = false
    }
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && open) {
      pinnedOpen.current = false
      setOpen(false)
      wrapper.current?.querySelector<HTMLButtonElement>('.product-menu-toggle')?.focus()
    }
  }
  function toggle() {
    if (pinnedOpen.current) {
      pinnedOpen.current = false
      setOpen(false)
      return
    }
    pinnedOpen.current = true
    setOpen(true)
  }
  function closeMobile(event: MouseEvent<HTMLAnchorElement>) {
    setOpen(false)
    pinnedOpen.current = false
    if (mobile) closeMobileMenu(event)
  }

  return (
    <div ref={wrapper} className={`product-nav-item${open ? ' is-open' : ''}`} onBlurCapture={onBlur} onKeyDown={onKeyDown}>
      <div className="product-nav-trigger">
        <NavLink to="/san-pham" onClick={mobile ? closeMobile : undefined} className={({ isActive }) => isActive ? 'is-active' : undefined}>Sản phẩm</NavLink>
        <button className="product-menu-toggle" type="button" aria-label="Xem nhóm sản phẩm" aria-expanded={open} aria-controls={panelId} onClick={toggle}><ChevronDown size={14} aria-hidden="true" /></button>
      </div>
      <div id={panelId} className="product-category-panel" hidden={!open}>
        <Link className="product-category-all" to="/san-pham" onClick={closeMobile}>Tất cả sản phẩm</Link>
        {productCategories.map((category) => <a key={category.id} href={`/san-pham#${category.id}`} onClick={closeMobile}>{category.title}</a>)}
      </div>
    </div>
  )
}

function RouteLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      {links.map((link) => (
        link.to === '/san-pham' ? <ProductNavigationItem key={link.to} mobile={mobile} /> :
          <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={mobile ? closeMobileMenu : undefined} className={({ isActive }) => isActive ? 'is-active' : undefined}>{link.label}</NavLink>
      ))}
    </>
  )
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link className="brand" to="/#top" aria-label="Trường Long, về đầu Trang chủ">
          <span className="brand-mark" aria-hidden="true"><span>TL</span></span>
          <span className="brand-copy">
            <span className="brand-name">TRƯỜNG LONG</span>
            <span className="brand-caption">CƠ KHÍ THEO YÊU CẦU</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          <RouteLinks />
        </nav>
        <Button asChild size="small" className="header-cta">
          <Link to="/lien-he">Kết nối với chúng tôi <MoveUpRight size={15} aria-hidden="true" /></Link>
        </Button>
        <details className="mobile-menu">
          <summary aria-label="Mở điều hướng">
            <span>Danh mục</span><ChevronDown size={16} aria-hidden="true" />
          </summary>
          <nav aria-label="Điều hướng di động">
            <RouteLinks mobile />
            <Link to="/lien-he" onClick={closeMobileMenu}>Kết nối với chúng tôi</Link>
          </nav>
        </details>
      </div>
    </header>
  )
}
