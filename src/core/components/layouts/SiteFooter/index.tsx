import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { company } from '@/core/constants/company'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-main">
        <Link className="brand footer-brand" to="/#top" aria-label="Trường Long, về đầu Trang chủ">
          <span className="brand-mark" aria-hidden="true"><span>TL</span></span>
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
