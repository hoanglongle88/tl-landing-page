import { ArrowLeft } from 'lucide-react'
import { Link } from '@/core/components/atoms/Link'

type PlaceholderPageProps = {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <section className="route-message section" aria-labelledby="route-message-title">
      <div className="container-shell route-message-content">
        <p className="eyebrow"><span aria-hidden="true" />TRƯỜNG LONG</p>
        <h1 id="route-message-title">{title}</h1>
        <p className="route-message-copy">Đang cập nhật. Nội dung trang này đang được chuẩn bị.</p>
        <Link className="button button-primary" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Về Trang chủ
        </Link>
      </div>
    </section>
  )
}
