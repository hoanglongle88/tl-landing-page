import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Product } from '@/core/interface/company.interface'

export function ProductCard({ product }: { product: Product }) {
  const to = product.detail ? `/san-pham/${product.detail.slug}` : '/san-pham'

  return (
    <article className="product-card">
      <Link className="product-card-link" to={to} aria-label={`${product.title} — ${product.detail ? 'Xem chi tiết' : 'Xem danh mục sản phẩm'}`}>
        <div className="product-photo">
          <img src={product.image} alt={product.imageAlt} loading="lazy" decoding="async" />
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
      <a className="product-photo-credit" href={product.photoSource} target="_blank" rel="noreferrer">Ảnh: {product.photoCredit}</a>
    </article>
  )
}
