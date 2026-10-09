import { ArrowUpRight, Box, FileCheck2, PackageCheck } from 'lucide-react'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { cooperationModels } from '@/core/constants/company'

const icons = [PackageCheck, FileCheck2, Box]

export function CooperationSection() {
  return (
    <section id="hop-tac" className="section cooperation-section" aria-labelledby="cooperation-title">
      <div className="container-shell cooperation-layout">
        <div className="cooperation-intro">
          <SectionHeading
            id="cooperation-title"
            eyebrow="HÌNH THỨC HỢP TÁC"
            title="Linh hoạt theo cách bạn cần"
            description="Phạm vi, vật tư, khối lượng và tiến độ được trao đổi để thống nhất theo từng đơn hàng."
            variant="inverse"
          />
          <a className="cooperation-link" href="#quy-trinh">Xem cách phối hợp <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="cooperation-list">
          {cooperationModels.map((model, index) => {
            const Icon = icons[index]
            return (
              <article className="cooperation-card" key={model.number}>
                <span className="cooperation-number">{model.number}</span>
                <div className="cooperation-card-content">
                  <span className="cooperation-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                  <div><h3>{model.title}</h3><p>{model.description}</p></div>
                </div>
                <ArrowUpRight className="cooperation-arrow" size={17} aria-hidden="true" />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
