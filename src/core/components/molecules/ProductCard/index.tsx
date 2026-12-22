import { ArrowUpRight } from 'lucide-react'
import { Card } from '@heroui/react/card'
import { Anchor, Link } from '@/core/components/atoms/Link'
import type { Product } from '@/core/interface/company.interface'
import { ProductImage } from '@/core/components/molecules/ProductImage'

export function ProductCard({ product }: { product: Product }) {
  const to = product.detail ? `/san-pham/${product.detail.slug}` : '/san-pham'

  return (
    <Card variant="transparent" className="product-card" render={(props) => <article {...props} />}>
      <Link className="product-card-link" to={to} aria-label={`${product.title} — ${product.detail ? 'Xem chi tiết' : 'Xem danh mục sản phẩm'}`}>
        <div className="product-photo">
          <ProductImage src={product.image} alt={product.imageAlt} />
          <span className="product-photo-badge">ẢNH THAM KHẢO</span>
        </div>
        <div className="product-card-content">
          <div className="product-card-top"><span className="product-number">{product.number}</span></div>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <div className="product-card-bottom">
            <span>{product.detail ? 'Xem chi tiết' : 'Xem danh mục'} <span className="product-card-application">· {product.application}</span></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </div>
        </div>
      </Link>
      <Anchor className="product-photo-credit" href={product.photoSource} target="_blank" rel="noreferrer">Ảnh: {product.photoCredit}</Anchor>
    </Card>
  )
}
