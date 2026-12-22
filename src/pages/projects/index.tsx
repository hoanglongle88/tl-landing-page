import { ArrowRight } from 'lucide-react'
import { Link } from '@/core/components/atoms/Link'
import { Button } from '@/core/components/atoms/Button'
import { ProjectGallerySection } from '@/pages/home/components/ProjectGallerySection'

export function ProjectsPage() {
  return (
    <>
      <section className="projects-hero" aria-labelledby="projects-title">
        <div className="container-shell">
          <nav className="about-breadcrumb" aria-label="Đường dẫn">
            <ol><li><Link to="/">Trang chủ</Link></li><li aria-current="page">Dự án</li></ol>
          </nav>
          <div className="projects-intro">
            <p className="eyebrow"><span aria-hidden="true" />DỰ ÁN VÀ NĂNG LỰC</p>
            <h1 id="projects-title">Năng lực gia công theo yêu cầu.</h1>
            <p>Một số hình ảnh tham khảo về sản phẩm và công việc cơ khí liên quan. Hồ sơ dự án thực tế sẽ được cập nhật khi có thông tin được xác nhận.</p>
          </div>
        </div>
      </section>

      <ProjectGallerySection />

      <section className="projects-cta">
        <div className="container-shell projects-cta-inner">
          <div><p className="eyebrow eyebrow-light"><span aria-hidden="true" />BẠN CÓ BẢN VẼ HOẶC YÊU CẦU RIÊNG?</p><h2>Trao đổi phương án gia công cùng Trường Long.</h2></div>
          <Button asChild variant="secondary"><Link to="/lien-he">Gửi yêu cầu <ArrowRight size={16} aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  )
}
