import { ArrowRight, ArrowUpRight, Check, ClipboardCheck } from 'lucide-react'
import { Card } from '@heroui/react/card'
import { Anchor, Link } from '@/core/components/atoms/Link'
import { Button } from '@/core/components/atoms/Button'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { ContactSection } from '@/pages/home/components/ContactSection'
import { aboutContent, cooperationModels, processStages, productCategories, products, qualityChecks } from '@/core/constants/company'

function getCategoryProducts(categoryId: string) {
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
            <h1 id="home-title">Gia công cơ khí theo yêu cầu công trình.</h1>
            <p>Nhận sản xuất theo bản vẽ kỹ thuật hoặc đơn đặt hàng riêng. Phạm vi, vật tư và thông số được hai bên thống nhất trước khi triển khai.</p>
            <div className="home-hero-actions">
              <Button asChild><Link to="/san-pham">Sản phẩm và dịch vụ <ArrowRight size={17} aria-hidden="true" /></Link></Button>
              <Link className="text-link" to="/lien-he">Gửi yêu cầu gia công <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="home-hero-visual">
            <img src={aboutContent.heroImage.src} alt={aboutContent.heroImage.alt} fetchPriority="high" />
            <figcaption>
              <span className="visual-caption-dot" aria-hidden="true" />
              <span><strong>Gia công theo bản vẽ và yêu cầu</strong><small>Ảnh minh họa, không phải ảnh xưởng hay sản phẩm Trường Long.</small><Anchor href={aboutContent.heroImage.photoSource} target="_blank" rel="noreferrer" className="hero-photo-credit">Ảnh: {aboutContent.heroImage.photoCredit}</Anchor></span>
            </figcaption>
            <span className="home-visual-index" aria-hidden="true">FABRICATION / TL</span>
          </figure>
        </div>
        <div className="container-shell home-hero-foot"><span>SẢN XUẤT THEO ĐƠN ĐẶT HÀNG</span><span>GIA CÔNG THEO BẢN VẼ</span></div>
      </section>

      <section className="section home-capabilities" aria-labelledby="home-capabilities-title">
        <div className="container-shell">
          <div className="section-topline">
            <SectionHeading id="home-capabilities-title" eyebrow="SẢN PHẨM VÀ DỊCH VỤ" title="Tìm đúng nhóm sản phẩm cần gia công" description="Mỗi danh mục dẫn tới các sản phẩm cụ thể. Chọn nhóm phù hợp để xem phạm vi và bắt đầu trao đổi đơn hàng." />
            <Link className="home-section-link" to="/san-pham">Xem toàn bộ danh mục <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="home-catalog-grid">
            {productCategories.map((category, index) => {
              const categoryProducts = getCategoryProducts(category.id)
              return (
                <Link className="home-catalog-card" to={`/san-pham/danh-muc/${category.id}`} key={category.id}>
                  <span className="home-category-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <ul>{categoryProducts.map((product) => <li key={product.id}>{product.title}</li>)}</ul>
                  <span className="home-catalog-link">Xem danh mục <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home-project-strip" aria-labelledby="home-project-title">
        <div className="container-shell home-project-inner">
          <div><p className="eyebrow"><span aria-hidden="true" />DỰ ÁN VÀ NĂNG LỰC</p><h2 id="home-project-title">Xem tư liệu công khai về sản phẩm Trường Long.</h2><p>Video giới thiệu gia công cột anten Monopole; hồ sơ công trình sẽ được bổ sung khi có tư liệu được xác nhận.</p></div>
          <Link className="home-project-link" to="/du-an">Xem dự án và năng lực <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section home-cooperation" aria-labelledby="home-cooperation-title">
        <div className="container-shell home-cooperation-layout">
          <div>
            <SectionHeading id="home-cooperation-title" eyebrow="CÁCH NHẬN GIA CÔNG" title="Chọn cách phối hợp phù hợp với đơn hàng" description="Trường Long trao đổi theo yêu cầu thực tế, từ sản phẩm đặt riêng đến bản vẽ và vật tư do đối tác cung cấp." />
            <Link className="cooperation-link" to="/gioi-thieu#hop-tac">Tìm hiểu cách phối hợp <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="home-cooperation-list">{cooperationModels.map((model) => <Card variant="transparent" className="home-cooperation-card" key={model.number} render={(props) => <article {...props} />}><span>{model.number}</span><div><h3>{model.title}</h3><p>{model.description}</p></div><ArrowUpRight size={17} aria-hidden="true" /></Card>)}</div>
        </div>
      </section>

      <section className="section home-order-flow" aria-labelledby="home-flow-title">
        <div className="container-shell">
          <div className="section-topline">
            <SectionHeading id="home-flow-title" eyebrow="TỪ YÊU CẦU ĐẾN BÀN GIAO" title="Rõ thông tin trước, dễ phối hợp trong từng bước" description="Quy trình tham khảo; nội dung cụ thể được điều chỉnh và thống nhất theo từng đơn hàng." />
            <span className="home-flow-mark"><ClipboardCheck size={22} aria-hidden="true" />THEO TỪNG ĐƠN HÀNG</span>
          </div>
          <ol className="home-flow-grid">{processStages.map((stage) => <li key={stage.number}><span>{stage.number}</span><h3>{stage.title}</h3><p>{stage.description}</p></li>)}</ol>
          <div className="home-quality-strip"><strong>Điểm kiểm tra có thể gồm</strong><ul>{qualityChecks.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul></div>
        </div>
      </section>

      <section className="home-closing-cta" aria-labelledby="home-cta-title">
        <div className="container-shell home-closing-inner"><div><p className="eyebrow eyebrow-light"><span aria-hidden="true" />TRAO ĐỔI YÊU CẦU GIA CÔNG</p><h2 id="home-cta-title">Bắt đầu từ bản vẽ và nhu cầu thực tế.</h2><p>Gửi thông tin về sản phẩm, vật tư, số lượng và tiến độ dự kiến để hai bên cùng làm rõ phạm vi.</p></div><Button asChild variant="secondary"><Link to="/lien-he">Liên hệ Trường Long <ArrowRight size={16} aria-hidden="true" /></Link></Button></div>
      </section>
      <ContactSection />
    </>
  )
}
