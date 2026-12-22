import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { ChevronDown, FolderKanban, House, Info, Menu, Package, Phone, X, MoveUpRight } from 'lucide-react'
import { Disclosure } from '@heroui/react/disclosure'
import { Link, NavLink } from '@/core/components/atoms/Link'
import { Button } from '@/core/components/atoms/Button'
import { productCategories } from '@/core/constants/company'

const links = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Giới thiệu', to: '/gioi-thieu' },
  { label: 'Sản phẩm và dịch vụ', to: '/san-pham' },
  { label: 'Dự án', to: '/du-an' },
  { label: 'Liên hệ', to: '/lien-he' },
]

function ProductNavigationItem({ mobile = false, onMobileNavigate }: { mobile?: boolean; onMobileNavigate?: () => void }) {
  const [open, setOpen] = useState(false)
  const pinnedOpen = useRef(false)
  const pointerInside = useRef(false)
  const wrapper = useRef<HTMLDivElement>(null)
  const panelId = mobile ? 'mobile-product-categories' : 'desktop-product-categories'

  useEffect(() => {
    if (!open) return
    function onDocumentPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) {
        setOpen(false)
        pinnedOpen.current = false
        pointerInside.current = false
      }
    }
    document.addEventListener('pointerdown', onDocumentPointerDown)
    return () => document.removeEventListener('pointerdown', onDocumentPointerDown)
  }, [open])

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (!wrapper.current?.contains(event.relatedTarget as Node | null) && !pointerInside.current && !pinnedOpen.current) {
      setOpen(false)
    }
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && open) {
      pinnedOpen.current = false
      pointerInside.current = false
      wrapper.current?.querySelector<HTMLButtonElement>('.product-menu-toggle')?.focus()
      setOpen(false)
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
  function closeMobile() {
    setOpen(false)
    pinnedOpen.current = false
    if (mobile) onMobileNavigate?.()
  }

  return (
    <div
      ref={wrapper}
      className={`product-nav-item${open ? ' is-open' : ''}`}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          pointerInside.current = true
          setOpen(true)
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          pointerInside.current = false
          if (!pinnedOpen.current && !wrapper.current?.contains(document.activeElement)) setOpen(false)
        }
      }}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={onBlur}
      onKeyDown={onKeyDown}
    >
      <div className="product-nav-trigger">
        <NavLink to="/san-pham" onClick={mobile ? closeMobile : undefined}>
          {mobile && <Package size={19} aria-hidden="true" />}
          <span>Sản phẩm và dịch vụ</span>
        </NavLink>
        <Button variant="quiet" size="small" className="product-menu-toggle" aria-label="Xem nhóm sản phẩm" aria-expanded={open} aria-controls={panelId} onPress={toggle}><ChevronDown size={14} aria-hidden="true" /></Button>
      </div>
      <div id={panelId} className="product-category-panel" hidden={!open}>
        <Link className="product-category-all" to="/san-pham" onClick={closeMobile}>Tất cả sản phẩm và dịch vụ</Link>
        {productCategories.map((category) => <Link key={category.id} to={`/san-pham/danh-muc/${category.id}`} onClick={closeMobile}>{category.title}</Link>)}
      </div>
    </div>
  )
}

function RouteLinks({ mobile = false, onMobileNavigate }: { mobile?: boolean; onMobileNavigate?: () => void }) {
  const icons = [House, Info, null, FolderKanban, Phone]
  return (
    <>
      {links.map((link) => (
        link.to === '/san-pham' ? <ProductNavigationItem key={link.to} mobile={mobile} onMobileNavigate={onMobileNavigate} /> :
          <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={mobile ? onMobileNavigate : undefined}>
            {mobile && (() => { const Icon = icons[links.indexOf(link)]; return Icon ? <Icon size={19} aria-hidden="true" /> : null })()}
            <span>{link.label}</span>
          </NavLink>
      ))}
    </>
  )
}

export function SiteHeader() {
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    function closeOnOutsidePointer(event: PointerEvent) {
      if (!mobileMenuRef.current?.contains(event.target as Node)) setMobileMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePointer)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer)
  }, [mobileMenuOpen])

  function closeOnEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && mobileMenuOpen) {
      setMobileMenuOpen(false)
      mobileMenuRef.current?.querySelector<HTMLButtonElement>('.mobile-menu-trigger')?.focus()
    }
  }

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link className="brand" to="/#top" aria-label="Trường Long, về đầu Trang chủ">
          <img className="brand-logo" src="/brand/tl-logo-mark.png" alt="" aria-hidden="true" width={1423} height={829} />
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
        <div ref={mobileMenuRef} className={`mobile-menu${mobileMenuOpen ? ' is-open' : ''}`} onKeyDown={closeOnEscape}>
          <Disclosure className="mobile-menu-disclosure" isExpanded={mobileMenuOpen} onExpandedChange={setMobileMenuOpen}>
            <Disclosure.Heading className="mobile-menu-heading">
              <Disclosure.Trigger className="mobile-menu-trigger">
                <Menu className="mobile-menu-open-icon" size={18} aria-hidden="true" />
                <X className="mobile-menu-close-icon" size={18} aria-hidden="true" />
                <span className="mobile-menu-open-label">Điều hướng</span>
                <span className="mobile-menu-close-label">Đóng</span>
                <ChevronDown className="mobile-menu-chevron" size={16} aria-hidden="true" />
              </Disclosure.Trigger>
            </Disclosure.Heading>
            <Disclosure.Content className="mobile-menu-content">
              <nav aria-label="Điều hướng di động">
                <RouteLinks mobile onMobileNavigate={() => setMobileMenuOpen(false)} />
                <Link className="mobile-menu-cta" to="/lien-he" onClick={() => setMobileMenuOpen(false)}><span>Trao đổi yêu cầu</span><MoveUpRight size={17} aria-hidden="true" /></Link>
              </nav>
            </Disclosure.Content>
          </Disclosure>
        </div>
      </div>
    </header>
  )
}
