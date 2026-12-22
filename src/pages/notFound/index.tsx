import { ArrowLeft } from 'lucide-react'
import { Link } from '@/core/components/atoms/Link'

export function NotFoundPage() {
  return (
    <section className="route-message section" aria-labelledby="not-found-title">
      <div className="container-shell route-message-content">
        <p className="eyebrow"><span aria-hidden="true" />404 · KHÔNG TÌM THẤY TRANG</p>
        <h1 id="not-found-title">Đường dẫn này chưa có nội dung.</h1>
        <p className="route-message-copy">Bạn có thể quay lại Trang chủ để tiếp tục tìm hiểu về Trường Long.</p>
        <Link className="button button-primary" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Về Trang chủ
        </Link>
      </div>
    </section>
  )
}
