import { Link } from 'react-router'
import { ProductCard } from '@/core/components/molecules/ProductCard'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { cooperationModels, productCategories, products } from '@/core/constants/company'
import { ProductCategorySection } from '@/pages/products/components/ProductCategorySection'

export function ProductsPage() {
  return (
    <>
      <section className="products-hero" aria-labelledby="products-page-title">
        <div className="container-shell">
          <nav className="about-breadcrumb" aria-label="Đường dẫn"><ol><li><Link to="/">Trang chủ</Link></li><li aria-current="page">Sản phẩm</li></ol></nav>
          <div className="products-hero-copy">
            <p className="eyebrow"><span aria-hidden="true" />DANH MỤC SẢN PHẨM</p>
            <h1 id="products-page-title">Sản phẩm cơ khí <span>theo nhu cầu công trình.</span></h1>
            <p>Trường Long nhận gia công các cấu kiện cơ khí theo bản vẽ và yêu cầu đã thống nhất. Chọn nhóm sản phẩm để xem phạm vi ứng dụng và thông tin gia công.</p>
          </div>
        </div>
      </section>

      <section className="section product-capability" aria-labelledby="product-capability-title">
        <div className="container-shell product-capability-inner">
          <div><p className="eyebrow"><span aria-hidden="true" />DỊCH VỤ GIA CÔNG</p><h2 id="product-capability-title">Gia công cơ khí theo yêu cầu</h2><p>Nhận sản xuất sản phẩm cơ khí theo đơn đặt hàng, bản vẽ kỹ thuật, kích thước, hình dạng và thông số được hai bên thống nhất.</p></div>
          <ProductCard product={products[0]} />
        </div>
      </section>

      {productCategories.map((category) => <ProductCategorySection key={category.id} category={category} />)}

      <section className="section product-cooperation" aria-labelledby="product-cooperation-title">
        <div className="container-shell">
          <SectionHeading id="product-cooperation-title" eyebrow="HÌNH THỨC HỢP TÁC" title="Thống nhất theo yêu cầu từng đơn hàng" description="Bản vẽ, vật tư, số lượng và tiến độ được trao đổi trước khi xác nhận phương án gia công." />
          <div className="product-cooperation-grid">{cooperationModels.map((model) => <article key={model.number}><span>{model.number}</span><h3>{model.title}</h3><p>{model.description}</p></article>)}</div>
          <p className="product-scope-note"><span aria-hidden="true">*</span> Với vỏ tủ điều khiển chiếu sáng, phạm vi là phần vỏ và kết cấu cơ khí; thiết bị điện, lắp đặt và đấu nối cần được xác nhận riêng.</p>
        </div>
      </section>
    </>
  )
}
