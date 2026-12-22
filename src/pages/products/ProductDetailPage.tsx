import { ArrowRight, Check } from 'lucide-react'
import { useParams } from 'react-router'
import { Anchor, Link } from '@/core/components/atoms/Link'
import { Button } from '@/core/components/atoms/Button'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { productCategories, products } from '@/core/constants/company'
import { ProductImage } from '@/core/components/molecules/ProductImage'
import type { Product, ProductCategory } from '@/core/interface/company.interface'
import { NotFoundPage } from '@/pages/notFound'

function ProductDetailContent({ product, category }: { product: Product; category?: ProductCategory }) {
  const detail = product.detail!
  return (
    <>
      <section className="product-detail-hero" aria-labelledby="product-detail-title">
        <div className="container-shell">
          <nav className="about-breadcrumb" aria-label="Đường dẫn"><ol><li><Link to="/">Trang chủ</Link></li><li><Link to="/san-pham">Sản phẩm</Link></li>{category && <li><Link to={`/san-pham#${category.id}`}>{category.title}</Link></li>}<li aria-current="page">{product.title}</li></ol></nav>
          <div className="product-detail-layout">
            <div className="product-detail-copy"><p className="eyebrow"><span aria-hidden="true" />{category?.title ?? 'SẢN PHẨM CƠ KHÍ'}</p><h1 id="product-detail-title">{product.title}</h1><p className="product-detail-lead">{product.description}</p><p className="product-detail-scope">{detail.fabricationScope}</p>{product.id === 'lighting-cabinet' && <p className="product-scope-note"><span aria-hidden="true">*</span> Thiết bị điện, lắp đặt hệ thống điều khiển và đấu nối cần được xác nhận riêng.</p>}<div className="product-detail-actions"><Button asChild><Link to="/lien-he">Trao đổi yêu cầu <ArrowRight size={17} aria-hidden="true" /></Link></Button><Link className="text-link" to="/san-pham">Xem tất cả sản phẩm</Link></div></div>
            <figure className="product-detail-visual"><ProductImage src={product.image} alt={product.imageAlt} loading="eager" /><figcaption><strong>Ảnh tham khảo</strong><Anchor href={product.photoSource} target="_blank" rel="noreferrer">Nguồn: {product.photoCredit}</Anchor></figcaption></figure>
          </div>
        </div>
      </section>
      <section className="section product-detail-applications" aria-labelledby="product-applications-title"><div className="container-shell product-detail-columns"><SectionHeading id="product-applications-title" eyebrow="PHẠM VI ỨNG DỤNG" title="Theo mục đích sử dụng của công trình" description="Ứng dụng dưới đây được tổng hợp từ thông tin doanh nghiệp cung cấp."/><ul>{detail.applications.map((application) => <li key={application}><Check size={17} aria-hidden="true"/><span>{application}</span></li>)}</ul></div></section>
      <section className="section product-detail-order" aria-labelledby="product-order-title"><div className="container-shell product-detail-order-inner"><div><p className="eyebrow"><span aria-hidden="true" />TRAO ĐỔI ĐƠN HÀNG</p><h2 id="product-order-title">Làm rõ yêu cầu trước khi gia công</h2><p>Phạm vi, bản vẽ, kích thước và dung sai, vật tư, số lượng, tiến độ và điều kiện bàn giao được hai bên trao đổi theo từng đơn hàng.</p></div><Button asChild><Link to="/lien-he">Liên hệ Trường Long <ArrowRight size={17} aria-hidden="true" /></Link></Button></div></section>
    </>
  )
}

export function ProductDetailPage() {
  const { productSlug } = useParams()
  const product = products.find((item) => item.detail?.slug === productSlug)
  if (!product?.detail) return <NotFoundPage />
  const category = productCategories.find((item) => item.productIds.includes(product.id))
  return <ProductDetailContent product={product} category={category} />
}
