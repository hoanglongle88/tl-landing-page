import { ArrowRight, ClipboardList } from 'lucide-react'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { processStages } from '@/core/constants/company'

export function ProcessSection() {
  return (
    <section id="quy-trinh" className="section process-section" aria-labelledby="process-title">
      <div className="container-shell">
        <div className="section-topline process-heading-row">
          <SectionHeading
            id="process-title"
            eyebrow="CÁCH PHỐI HỢP"
            title="Rõ yêu cầu trước, an tâm trong từng bước"
            description="Quy trình tham khảo để hai bên cùng thống nhất phạm vi công việc cho mỗi đơn hàng."
          />
          <div className="process-stamp"><ClipboardList size={19} aria-hidden="true" /><span>TRAO ĐỔI<br />TỪ ĐẦU</span></div>
        </div>
        <ol className="process-grid">
          {processStages.map((stage, index) => (
            <li className="process-step" key={stage.number}>
              <div className="process-step-top"><span>{stage.number}</span>{index < processStages.length - 1 ? <i aria-hidden="true"><ArrowRight size={14} /></i> : null}</div>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
