import { ArrowRight, Check } from 'lucide-react'
import { Card } from '@heroui/react/card'
import { Anchor, Link } from '@/core/components/atoms/Link'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { Button } from '@/core/components/atoms/Button'
import { aboutContent, company } from '@/core/constants/company'

export function AboutPage() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="container-shell">
          <nav className="about-breadcrumb" aria-label="Đường dẫn">
            <ol>
              <li><Link to="/">Trang chủ</Link></li>
              <li aria-current="page">Giới thiệu</li>
            </ol>
          </nav>

          <div className="about-hero-layout">
            <div className="about-hero-copy">
              <p className="eyebrow"><span aria-hidden="true" />GIỚI THIỆU TRƯỜNG LONG</p>
              <h1 id="about-title">Đối tác gia công <span>cơ khí theo yêu cầu.</span></h1>
              <p className="about-hero-description">{company.description}</p>
              <div className="about-hero-actions">
                <Button asChild>
                  <Link to="/lien-he">Trao đổi nhu cầu <ArrowRight size={17} aria-hidden="true" /></Link>
                </Button>
              </div>
            </div>

            <figure className="about-hero-visual">
              <img src={aboutContent.heroImage.src} alt={aboutContent.heroImage.alt} fetchPriority="high" />
              <figcaption>
                <span className="visual-caption-dot" aria-hidden="true" />
                <span>
                  <strong>Ảnh tham khảo gia công kim loại</strong>
                  <small>{aboutContent.heroImage.caption}</small>
                  <Anchor href={aboutContent.heroImage.photoSource} target="_blank" rel="noreferrer" className="hero-photo-credit">
                    Nguồn: {aboutContent.heroImage.photoCredit}
                  </Anchor>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section about-overview" aria-labelledby="about-overview-title">
        <div className="container-shell about-overview-layout">
          <SectionHeading
            id="about-overview-title"
            eyebrow="TRƯỜNG LONG LÀ AI"
            title="Làm rõ yêu cầu trước khi sản xuất"
            description="Từ bản vẽ đến sản phẩm cơ khí, mỗi đơn hàng bắt đầu bằng việc thống nhất phạm vi và nhu cầu thực tế."
          />
          <div className="about-overview-copy">
            <p>{aboutContent.overview}</p>
            <p>{aboutContent.approach}</p>
          </div>
        </div>
      </section>

      <section className="section about-sectors" aria-labelledby="about-sectors-title">
        <div className="container-shell">
          <div className="section-topline">
            <SectionHeading
              id="about-sectors-title"
              eyebrow="LĨNH VỰC PHỤC VỤ"
              title="Cơ khí cho nhiều nhu cầu hạ tầng"
              description="Các nhóm lĩnh vực được nêu trong hồ sơ công ty. Phạm vi gia công cụ thể được xác định theo yêu cầu từng đơn hàng."
            />
            <span className="side-note">THEO NHU CẦU THỰC TẾ</span>
          </div>
          <ul className="about-sector-list">
            {[
              { label: 'Hạ tầng giao thông', categoryId: 'giao-thong' },
              { label: 'Viễn thông', categoryId: 'vien-thong' },
              { label: 'Chiếu sáng', categoryId: 'chieu-sang' },
              { label: 'Công trình công nghiệp', categoryId: 'thoat-nuoc-ha-tang', note: 'Xem nhóm hạ tầng' },
            ].map((sector, index) => (
              <li key={sector.label}>
                <span className="about-sector-index">0{index + 1}</span>
                <Link to={`/san-pham#${sector.categoryId}`}><span>{sector.label}</span>{sector.note && <small>{sector.note} <ArrowRight size={13} aria-hidden="true" /></small>}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="hop-tac" className="section about-cooperation" aria-labelledby="about-cooperation-title">
        <div className="container-shell">
          <div className="section-topline">
            <SectionHeading
              id="about-cooperation-title"
              eyebrow="HÌNH THỨC HỢP TÁC"
              title="Linh hoạt theo từng đơn hàng"
              description="Hai bên trao đổi phạm vi công việc, nguồn vật tư và yêu cầu kỹ thuật trước khi thống nhất phương án thực hiện."
            />
          </div>
          <div className="about-cooperation-grid">
            {aboutContent.cooperationModels.map((model) => (
              <Card variant="transparent" className="about-cooperation-card" key={model.number} render={(props) => <article {...props} />}>
                <span className="about-card-index">{model.number}</span>
                <h3>{model.title}</h3>
                <p>{model.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-approach" aria-labelledby="about-approach-title">
        <div className="container-shell about-approach-layout">
          <SectionHeading
            id="about-approach-title"
            eyebrow="CÁCH PHỐI HỢP"
            title="Thống nhất rõ những yếu tố của đơn hàng"
            description="Yêu cầu được xem xét theo sản phẩm và điều kiện thực tế trước khi hai bên chốt phương án."
          />
          <div>
            <ul className="about-collaboration-list">
              {aboutContent.collaborationPoints.map((point) => (
                <li key={point}><Check size={16} aria-hidden="true" /><span>{point}</span></li>
              ))}
            </ul>
            <p className="about-approach-note">Các bước triển khai cụ thể được trao đổi và thống nhất theo từng đơn hàng.</p>
          </div>
        </div>
      </section>

      <section className="section about-direction" aria-labelledby="about-direction-title">
        <div className="container-shell">
          <SectionHeading
            id="about-direction-title"
            eyebrow="ĐỊNH HƯỚNG"
            title="Hướng tới hợp tác bền vững"
            description="Tầm nhìn và sứ mệnh được xây dựng quanh nhu cầu kỹ thuật và sự hợp tác cùng khách hàng."
          />
          <div className="about-direction-grid">
            <Card variant="transparent" className="about-direction-card" render={(props) => <article {...props} />}>
              <span className="about-direction-label">TẦM NHÌN</span>
              <p>{aboutContent.vision}</p>
            </Card>
            <Card variant="transparent" className="about-direction-card about-direction-card-accent" render={(props) => <article {...props} />}>
              <span className="about-direction-label">SỨ MỆNH</span>
              <p>{aboutContent.mission}</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="section about-values" aria-labelledby="about-values-title">
        <div className="container-shell">
          <SectionHeading
            id="about-values-title"
            eyebrow="GIÁ TRỊ CỐT LÕI"
            title="Nguyên tắc trong quá trình hợp tác"
          />
          <div className="about-values-grid">
            {aboutContent.coreValues.map((value, index) => (
              <Card variant="transparent" className="about-value-card" key={value.title} render={(props) => <article {...props} />}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta" aria-labelledby="about-cta-title">
        <div className="container-shell about-cta-inner">
          <div>
            <p className="eyebrow eyebrow-light"><span aria-hidden="true" />CÙNG BẮT ĐẦU TỪ YÊU CẦU CỦA BẠN</p>
            <h2 id="about-cta-title">Bạn đang cần gia công theo bản vẽ?</h2>
            <p>Trao đổi về yêu cầu kỹ thuật, vật tư, số lượng và tiến độ cho đơn hàng.</p>
          </div>
          <Button asChild variant="secondary">
            <Link to="/lien-he">Liên hệ Trường Long <ArrowRight size={16} aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </>
  )
}
