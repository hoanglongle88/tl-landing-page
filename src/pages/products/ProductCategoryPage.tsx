import { ArrowRight } from 'lucide-react'
import { useParams } from 'react-router'
import { Link } from '@/core/components/atoms/Link'
import { Button } from '@/core/components/atoms/Button'
import { ProductCard } from '@/core/components/molecules/ProductCard'
import { productCategories, products } from '@/core/constants/company'
import { NotFoundPage } from '@/pages/notFound'

export function ProductCategoryPage() {
  const { categoryId } = useParams()
  const category = productCategories.find((item) => item.id === categoryId)

  if (!category) return <NotFoundPage />

  const categoryProducts = category.productIds.flatMap((id) => {
    const product = products.find((item) => item.id === id)
    return product ? [product] : []
  })

  return (
    <>
      <section className="category-page-hero" aria-labelledby="category-page-title">
        <div className="container-shell">
          <nav className="about-breadcrumb" aria-label="Đường dẫn">
            <ol>
              <li><Link to="/">Trang chủ</Link></li>
              <li><Link to="/san-pham">Sản phẩm và dịch vụ</Link></li>
              <li aria-current="page">{category.title}</li>
            </ol>
          </nav>
          <div className="category-page-intro">
            <div>
              <p className="eyebrow"><span aria-hidden="true" />DANH MỤC</p>
              <h1 id="category-page-title">{category.title}</h1>
              <p>{category.description}</p>
            </div>
            <span className="category-page-count">{String(categoryProducts.length).padStart(2, '0')}<small>SẢN PHẨM</small></span>
          </div>
        </div>
      </section>
      <section className="section category-page-content" aria-labelledby="category-products-title">
        <div className="container-shell">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow"><span aria-hidden="true" />SẢN PHẨM TRONG DANH MỤC</p>
              <h2 id="category-products-title">Trao đổi theo yêu cầu công trình</h2>
            </div>
            <Link className="category-back-link" to="/san-pham">Xem tất cả danh mục <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          {categoryProducts.length > 0 ? (
            <div className="product-category-grid">{categoryProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          ) : (
            <p className="category-empty-state">Danh mục này đang được cập nhật. Anh/chị có thể gửi bản vẽ để Trường Long trao đổi phạm vi gia công.</p>
          )}
        </div>
      </section>
      <section className="category-page-cta">
        <div className="container-shell category-page-cta-inner">
          <div><p className="eyebrow eyebrow-light"><span aria-hidden="true" />BẮT ĐẦU TỪ BẢN VẼ</p><h2>Chưa thấy đúng sản phẩm cần tìm?</h2><p>Trường Long nhận trao đổi yêu cầu gia công riêng theo bản vẽ, vật tư và điều kiện đơn hàng.</p></div>
          <Button asChild variant="secondary"><Link to="/lien-he">Trao đổi yêu cầu <ArrowRight size={16} aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  )
}
