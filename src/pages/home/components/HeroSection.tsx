import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import { Button } from '@/core/components/atoms/Button'
import { company } from '@/core/constants/company'

const assurances = ['Theo bản vẽ kỹ thuật', 'Linh hoạt vật tư', 'Thống nhất trước sản xuất']

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="container-shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" />ĐỐI TÁC GIA CÔNG CƠ KHÍ</p>
          <h1 id="hero-title">Gia công đúng yêu cầu.<br /><span>Vững bước cùng</span><br />công trình.</h1>
          <p className="hero-description">{company.description}</p>
          <div className="hero-actions">
            <Button asChild>
              <a href="#contact">Trao đổi nhu cầu <ArrowRight size={17} aria-hidden="true" /></a>
            </Button>
            <a href="#san-pham" className="text-link">Khám phá sản phẩm <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <ul className="hero-assurances" aria-label="Hình thức gia công">
            {assurances.map((item) => <li key={item}><Check size={14} aria-hidden="true" />{item}</li>)}
          </ul>
        </div>
        <figure className="hero-visual">
          <img src="/images/sample-hero-fabrication.jpg" alt="Ảnh tham khảo thợ hàn gia công chi tiết kim loại trong nhà xưởng" fetchPriority="high" />
          <figcaption>
            <span className="visual-caption-dot" aria-hidden="true" />
            <span>
              <strong>Ảnh tham khảo gia công kim loại</strong>
              <small>Ảnh minh họa, không phải nhà xưởng của Trường Long</small>
              <a className="hero-photo-credit" href="https://www.pexels.com/photo/man-welding-steel-10395741/" target="_blank" rel="noreferrer">Nguồn: Elif / Pexels</a>
            </span>
          </figcaption>
          <span className="visual-index" aria-hidden="true">ẢNH MẪU / 01</span>
        </figure>
      </div>
      <div className="container-shell hero-bottomline" aria-hidden="true">
        <span>HẠ TẦNG</span><i /><span>VIỄN THÔNG</span><i /><span>CHIẾU SÁNG</span><i /><span>CÔNG NGHIỆP</span>
      </div>
    </section>
  )
}
