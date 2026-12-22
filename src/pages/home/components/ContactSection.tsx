import { ArrowRight, Building2 } from 'lucide-react'
import { Card } from '@heroui/react/card'
import { Link } from '@/core/components/atoms/Link'
import { company } from '@/core/constants/company'
import { Button } from '@/core/components/atoms/Button'

export function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="container-shell contact-layout">
        <div className="contact-copy">
          <p className="eyebrow eyebrow-light"><span aria-hidden="true" />KẾT NỐI TRƯỜNG LONG</p>
          <h2 id="contact-title">Cùng bắt đầu từ<br /><span>yêu cầu của bạn.</span></h2>
          <p className="contact-description">Trao đổi về sản phẩm, bản vẽ kỹ thuật, vật tư và tiến độ để cùng thống nhất phương án gia công phù hợp.</p>
          <div className="contact-actions">
            <Button asChild>
              <Link to="/lien-he">Gửi yêu cầu gia công<ArrowRight size={16} aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
        <Card variant="transparent" className="contact-company-card">
          <span className="contact-card-icon"><Building2 size={21} aria-hidden="true" /></span>
          <span className="contact-card-label">ĐƠN VỊ GIA CÔNG CƠ KHÍ</span>
          <h3>{company.name}</h3>
          <span className="contact-card-divider" />
          <p>Gia công theo yêu cầu<br />Đồng hành cùng công trình của bạn.</p>
          <span className="contact-card-index" aria-hidden="true">TL / COMPANY</span>
        </Card>
      </div>
      <div className="contact-gridline" aria-hidden="true" />
    </section>
  )
}
