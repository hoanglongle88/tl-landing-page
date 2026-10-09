import { ArrowRight, ArrowUpRight, Check, ClipboardCheck } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/core/components/atoms/Button'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { ContactSection } from '@/pages/home/components/ContactSection'
import { aboutContent, cooperationModels, processStages, productCategories, products, qualityChecks } from '@/core/constants/company'

const categoryProducts = (categoryId: string) => {
  const category = productCategories.find((item) => item.id === categoryId)
  return category?.productIds.flatMap((productId) => {
    const product = products.find((item) => item.id === productId)
    return product ? [product] : []
  }) ?? []
}

export function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="container-shell home-hero-layout">
          <div className="home-hero-copy">
            <p className="eyebrow"><span aria-hidden="true" />TRƯỜNG LONG · GIA CÔNG CƠ KHÍ</p>
            <h1 id="home-title">Từ bản vẽ đến <span>cấu kiện thực tế.</span></h1>
            <p>Nhận gia công theo bản vẽ kỹ thuật và yêu cầu riêng, phục vụ các nhóm hạ tầng, viễn thông, chiếu sáng và công trình công nghiệp.</p>
            <div className="home-hero-actions">
              <Button asChild><Link to="/san-pham">Xem sản phẩm <ArrowRight size={17} aria-hidden="true" /></Link></Button>
              <Link className="text-link" to="/lien-he">Trao đổi yêu cầu <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="home-hero-visual">
            <img src={aboutContent.heroImage.src} alt={aboutContent.heroImage.alt} fetchPriority="high" />
            <figcaption><span className="visual-caption-dot" aria-hidden="true" /><span><strong>Ảnh tham khảo gia công kim loại</strong><small>{aboutContent.heroImage.caption}</small><a href={aboutContent.heroImage.photoSource} target="_blank" rel="noreferrer" className="hero-photo-credit">Nguồn: {aboutContent.heroImage.photoCredit}</a></span></figcaption>
            <span className="home-visual-index" aria-hidden="true">FABRICATION / TL</span>
          </figure>
        </div>
        <div className="container-shell home-hero-foot"><span>THEO BẢN VẼ VÀ YÊU CẦU ĐÃ THỐNG NHẤT</span><span>01 — 04</span></div>
      </section>

      <section className="section home-capabilities" aria-labelledby="home-capabilities-title">
        <div className="container-shell">
          <div className="section-topline"><SectionHeading id="home-capabilities-title" eyebrow="NHÓM SẢN PHẨM" title="Năng lực phục vụ hạ tầng" description="Chọn lĩnh vực để xem các nhóm cấu kiện Trường Long nhận gia công theo yêu cầu từng đơn hàng."/><Link className="home-section-link" to="/san-pham">Toàn bộ sản phẩm <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
          <div className="home-category-list">
            {productCategories.map((category, index) => {
              const firstProduct = categoryProducts(category.id)[0]
              return <Link className="home-category-item" to={`/san-pham#${category.id}`} key={category.id}>
                <span className="home-category-number">0{index + 1}</span>
                <span className="home-category-copy"><strong>{category.title}</strong><small>{firstProduct?.title ?? 'Sản phẩm theo yêu cầu'}</small></span>
                {firstProduct && <img src={firstProduct.image} alt="" loading="lazy" />}
                <ArrowUpRight className="home-category-arrow" size={20} aria-hidden="true" />
              </Link>
            })}
          </div>
        </div>
      </section>

      <section className="section home-cooperation" aria-labelledby="home-cooperation-title">
        <div className="container-shell home-cooperation-layout">
          <div><SectionHeading id="home-cooperation-title" eyebrow="HÌNH THỨC HỢP TÁC" title="Thống nhất cách làm cho từng đơn hàng" description="Phạm vi gia công, nguồn vật tư và yêu cầu kỹ thuật được hai bên trao đổi trước khi triển khai."/><Link className="cooperation-link" to="/gioi-thieu#hop-tac">Tìm hiểu cách phối hợp <ArrowRight size={15} aria-hidden="true"/></Link></div>
          <div className="home-cooperation-list">{cooperationModels.map((model) => <article key={model.number}><span>{model.number}</span><div><h3>{model.title}</h3><p>{model.description}</p></div><ArrowUpRight size={17} aria-hidden="true"/></article>)}</div>
        </div>
      </section>

      <section className="section home-order-flow" aria-labelledby="home-flow-title">
        <div className="container-shell">
          <div className="section-topline"><SectionHeading id="home-flow-title" eyebrow="PHỐI HỢP THEO TỪNG ĐƠN HÀNG" title="Làm rõ yêu cầu, theo sát chất lượng" description="Các bước tham khảo được điều chỉnh theo phạm vi và điều kiện của mỗi đơn hàng; nội dung cụ thể do hai bên thống nhất."/><span className="home-flow-mark"><ClipboardCheck size={22} aria-hidden="true"/>ORDER / QUALITY</span></div>
          <ol className="home-flow-grid">{processStages.map((stage) => <li key={stage.number}><span>{stage.number}</span><h3>{stage.title}</h3><p>{stage.description}</p></li>)}</ol>
          <div className="home-quality-strip"><strong>Điểm kiểm tra có thể gồm</strong><ul>{qualityChecks.map((item) => <li key={item}><Check size={15} aria-hidden="true"/>{item}</li>)}</ul></div>
        </div>
      </section>

      <section className="home-closing-cta" aria-labelledby="home-cta-title">
        <div className="container-shell home-closing-inner"><div><p className="eyebrow eyebrow-light"><span aria-hidden="true"/>TRAO ĐỔI YÊU CẦU GIA CÔNG</p><h2 id="home-cta-title">Bắt đầu từ bản vẽ và nhu cầu thực tế.</h2><p>Liên hệ Trường Long để trao đổi phạm vi, vật tư, số lượng và tiến độ dự kiến cho đơn hàng.</p></div><Button asChild variant="secondary"><Link to="/lien-he">Trao đổi yêu cầu <ArrowRight size={16} aria-hidden="true"/></Link></Button></div>
      </section>
      <ContactSection />
    </>
  )
}
