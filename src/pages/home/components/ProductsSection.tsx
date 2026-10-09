import { DraftingCompass } from 'lucide-react'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { ProductCard } from '@/core/components/molecules/ProductCard'
import { products } from '@/core/constants/company'

export function ProductsSection() {
  return (
    <section id="san-pham" className="section products-section" aria-labelledby="products-title">
      <div className="container-shell">
        <div className="section-topline">
          <SectionHeading
            id="products-title"
            eyebrow="SẢN PHẨM & DỊCH VỤ"
            title="Giải pháp cơ khí cho những nhu cầu cụ thể"
            description="Từ cấu kiện hạ tầng đến sản phẩm theo bản vẽ riêng, mỗi đơn hàng bắt đầu bằng việc làm rõ yêu cầu kỹ thuật."
          />
          <span className="side-note"><DraftingCompass size={16} aria-hidden="true" /> NHẬN GIA CÔNG THEO BẢN VẼ</span>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
        <p className="product-scope-note"><span aria-hidden="true">*</span> Với tủ điều khiển chiếu sáng, phạm vi hiện tại là gia công phần vỏ và kết cấu cơ khí. Thiết bị điện, lắp đặt và đấu nối cần được xác nhận riêng.</p>
      </div>
    </section>
  )
}
