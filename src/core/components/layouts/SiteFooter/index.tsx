import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/core/components/atoms/Link'
import { company } from '@/core/constants/company'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-main">
        <Link className="brand footer-brand" to="/#top" aria-label="Trường Long, về đầu Trang chủ">
          <img className="brand-logo" src="/brand/tl-logo-mark.png" alt="" aria-hidden="true" width={1423} height={829} />
          <span className="brand-copy"><span className="brand-name">TRƯỜNG LONG</span><span className="brand-caption">CƠ KHÍ THEO YÊU CẦU</span></span>
        </Link>
        <p>{company.name}</p>
        <Link to="/#top" className="back-top">Lên đầu trang <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      <div className="container-shell footer-bottom">
        <span>© {new Date().getFullYear()} Trường Long</span>
        <span>Gia công cơ khí theo yêu cầu</span>
      </div>
    </footer>
  )
}
