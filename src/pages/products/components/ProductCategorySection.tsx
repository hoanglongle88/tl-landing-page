import { ProductCard } from '@/core/components/molecules/ProductCard'
import { Link } from '@/core/components/atoms/Link'
import { productCategories, products } from '@/core/constants/company'
import type { ProductCategory } from '@/core/interface/company.interface'

function getCategoryProducts(category: ProductCategory) {
  return category.productIds.flatMap((id) => {
    const product = products.find((item) => item.id === id)
    return product ? [product] : []
  })
}

export function ProductCategorySection({ category }: { category: ProductCategory }) {
  const categoryProducts = getCategoryProducts(category)
  return (
    <section id={category.id} className="section product-category-section" aria-labelledby={`${category.id}-title`}>
      <div className="container-shell">
        <div className="product-category-heading">
          <span className="product-category-index">{String(productCategories.indexOf(category) + 1).padStart(2, '0')}</span>
          <div><p className="eyebrow"><span aria-hidden="true" />NHÓM SẢN PHẨM</p><h2 id={`${category.id}-title`}><Link to={`/san-pham/danh-muc/${category.id}`}>{category.title}</Link></h2></div>
          <span className="product-category-count">{categoryProducts.length} sản phẩm</span>
        </div>
        {category.description && <p className="product-category-description">{category.description}</p>}
        <div className="product-category-grid">{categoryProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </div>
    </section>
  )
}
