import { useState } from 'react'
import { DraftingCompass } from 'lucide-react'

type ProductImageProps = {
  src: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
}

export function ProductImage({ src, alt, className = '', loading = 'lazy' }: ProductImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`product-image-fallback ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt}>
        <DraftingCompass size={30} strokeWidth={1.4} aria-hidden="true" />
        <span>Ảnh tham khảo đang cập nhật</span>
      </div>
    )
  }

  return <img className={className} src={src} alt={alt} loading={loading} decoding="async" onError={() => setFailed(true)} />
}
