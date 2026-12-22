import { Card } from '@heroui/react/card'
import { Link } from '@/core/components/atoms/Link'
import { ContactRequestForm } from '@/pages/contact/components/ContactRequestForm'
import { ContactLocationPanel } from '@/pages/contact/components/ContactLocationPanel'

export function ContactPage() {
  return (
    <>
      <section className="contact-page-hero" aria-labelledby="contact-page-title">
        <div className="container-shell">
          <nav className="about-breadcrumb" aria-label="Đường dẫn">
            <ol>
              <li><Link to="/">Trang chủ</Link></li>
              <li aria-current="page">Liên hệ</li>
            </ol>
          </nav>
          <div className="contact-page-intro">
            <p className="eyebrow"><span aria-hidden="true" />KẾT NỐI TRƯỜNG LONG</p>
            <h1 id="contact-page-title">Trao đổi yêu cầu <span>gia công.</span></h1>
            <p>Gửi thông tin sản phẩm và yêu cầu kỹ thuật hiện có để bắt đầu trao đổi về phạm vi gia công.</p>
          </div>
        </div>
      </section>
      <section className="section contact-page-main" aria-label="Gửi yêu cầu và thông tin vị trí">
        <div className="container-shell contact-page-grid">
          <Card variant="transparent" className="contact-form-card" aria-labelledby="contact-form-title" render={(props) => <section {...props} />}>
            <p className="eyebrow"><span aria-hidden="true" />YÊU CẦU GIA CÔNG</p>
            <h2 id="contact-form-title">Thông tin dự án</h2>
            <ContactRequestForm />
          </Card>
          <Card variant="transparent" className="contact-location-card" aria-labelledby="contact-location-title" render={(props) => <aside {...props} />}>
            <p className="eyebrow"><span aria-hidden="true" />VỊ TRÍ</p>
            <h2 id="contact-location-title">Tìm Trường Long</h2>
            <ContactLocationPanel />
          </Card>
        </div>
      </section>
    </>
  )
}
