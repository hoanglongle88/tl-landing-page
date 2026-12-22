import { Link } from '@/core/components/atoms/Link'
import { ArrowRight } from 'lucide-react'
import { Card } from '@heroui/react/card'
import { Button } from '@/core/components/atoms/Button'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { cooperationModels, productCategories } from '@/core/constants/company'
import { ProductCategorySection } from '@/pages/products/components/ProductCategorySection'

export function ProductsPage() {
  return (
    <>
      <section className="products-hero" aria-labelledby="products-page-title">
        <div className="container-shell">
          <nav className="about-breadcrumb" aria-label="Đường dẫn"><ol><li><Link to="/">Trang chủ</Link></li><li aria-current="page">Sản phẩm và dịch vụ</li></ol></nav>
          <div className="products-hero-copy">
            <p className="eyebrow"><span aria-hidden="true" />SẢN PHẨM VÀ DỊCH VỤ</p>
            <h1 id="products-page-title">Danh mục gia công <span>theo nhu cầu công trình.</span></h1>
            <p>Chọn danh mục để xem sản phẩm, phạm vi gia công và thông tin trao đổi cho từng nhóm.</p>
          </div>
        </div>
      </section>

      <section className="product-capability" aria-labelledby="product-capability-title">
        <div className="container-shell product-capability-inner">
          <div><p className="eyebrow"><span aria-hidden="true" />DỊCH VỤ GIA CÔNG</p><h2 id="product-capability-title">Có bản vẽ hoặc yêu cầu riêng?</h2><p>Trường Long nhận sản xuất trọn gói theo đơn đặt hàng hoặc gia công theo bản vẽ và vật tư do đối tác cung cấp.</p></div>
          <Button asChild variant="secondary"><Link to="/san-pham/danh-muc/gia-cong-theo-yeu-cau">Xem dịch vụ gia công <ArrowRight size={16} aria-hidden="true" /></Link></Button>
        </div>
      </section>

      {productCategories.map((category) => <ProductCategorySection key={category.id} category={category} />)}

      <section className="section product-cooperation" aria-labelledby="product-cooperation-title">
        <div className="container-shell">
          <SectionHeading id="product-cooperation-title" eyebrow="HÌNH THỨC HỢP TÁC" title="Thống nhất theo yêu cầu từng đơn hàng" description="Bản vẽ, vật tư, số lượng và tiến độ được trao đổi trước khi xác nhận phương án gia công." />
          <div className="product-cooperation-grid">{cooperationModels.map((model) => <Card variant="transparent" className="product-cooperation-card" key={model.number} render={(props) => <article {...props} />}><span>{model.number}</span><h3>{model.title}</h3><p>{model.description}</p></Card>)}</div>
          <p className="product-scope-note"><span aria-hidden="true">*</span> Với vỏ tủ điều khiển chiếu sáng, phạm vi là phần vỏ và kết cấu cơ khí; thiết bị điện, lắp đặt và đấu nối cần được xác nhận riêng.</p>
        </div>
      </section>
    </>
  )
}
