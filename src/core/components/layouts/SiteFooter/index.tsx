import { ArrowUpRight, MapPin } from 'lucide-react'
import { Anchor, Link } from '@/core/components/atoms/Link'
import { company } from '@/core/constants/company'
import { companyLocation, companyLocationDirectionsUrl } from '@/core/constants/contact'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-main">
        <div className="footer-identity">
          <Link className="brand footer-brand" to="/#top" aria-label="Trường Long, về đầu Trang chủ">
            <img className="brand-logo" src="/brand/tl-logo-mark.png" alt="" aria-hidden="true" width={1423} height={829} />
            <span className="brand-copy"><span className="brand-name">TRƯỜNG LONG</span><span className="brand-caption">CƠ KHÍ THEO YÊU CẦU</span></span>
          </Link>
          <p className="footer-company-name">{company.name}</p>
          <span className="footer-brand-rule" aria-hidden="true" />
        </div>
        <nav className="footer-navigation" aria-label="Liên kết cuối trang">
          <p className="footer-column-title">Khám phá</p>
          <Link to="/gioi-thieu">Giới thiệu</Link>
          <Link to="/san-pham">Sản phẩm và dịch vụ</Link>
          <Link to="/du-an">Dự án</Link>
          <Link to="/lien-he">Liên hệ</Link>
        </nav>
        <div className="footer-location">
          <p className="footer-column-title">Địa chỉ</p>
          <p className="footer-address"><MapPin size={17} aria-hidden="true" /><span>{companyLocation.address}</span></p>
          <Link className="footer-map-link" to="/lien-he">Thông tin liên hệ <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Anchor className="footer-map-link" href={companyLocationDirectionsUrl} target="_blank" rel="noreferrer">Chỉ đường đến Trường Long <ArrowUpRight size={15} aria-hidden="true" /></Anchor>
        </div>
        <Link to="/#top" className="back-top">Lên đầu trang <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      <div className="container-shell footer-bottom">
        <span>© {new Date().getFullYear()} Trường Long. Bảo lưu mọi quyền.</span>
        <span>Gia công cơ khí theo yêu cầu</span>
      </div>
    </footer>
  )
}
