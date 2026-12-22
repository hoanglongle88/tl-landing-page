import { ArrowUpRight } from 'lucide-react'
import { Card } from '@heroui/react/card'
import { Anchor } from '@/core/components/atoms/Link'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { reasons } from '@/core/constants/company'

export function WhyTruongLongSection() {
  return (
    <section className="section reasons-section" aria-labelledby="reasons-title">
      <div className="container-shell">
        <div className="section-topline">
          <SectionHeading
            id="reasons-title"
            eyebrow="VÌ SAO CHỌN TRƯỜNG LONG"
            title="Một đối tác cùng bạn làm rõ bài toán gia công"
            description="Tập trung vào yêu cầu thực tế, phạm vi sản xuất và cách phối hợp phù hợp cho từng công trình."
          />
          <Anchor className="reasons-link" href="#contact">Bắt đầu trao đổi <ArrowUpRight size={15} aria-hidden="true" /></Anchor>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason) => (
            <Card variant="transparent" className="reason-card" key={reason.number} render={(props) => <article {...props} />}>
              <span>{reason.number}</span><h3>{reason.title}</h3><p>{reason.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
