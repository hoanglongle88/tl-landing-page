import { Check, ScanLine } from 'lucide-react'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { qualityChecks } from '@/core/constants/company'

export function QualitySection() {
  return (
    <section className="section quality-section" aria-labelledby="quality-title">
      <div className="container-shell quality-layout">
        <div className="quality-visual" aria-hidden="true">
          <div className="quality-ring quality-ring-outer" />
          <div className="quality-ring quality-ring-inner" />
          <div className="quality-mark"><ScanLine size={47} strokeWidth={1.2} /></div>
          <span className="quality-coordinate quality-coordinate-a">QC / 01</span>
          <span className="quality-coordinate quality-coordinate-b">KỸ THUẬT</span>
          <span className="quality-cross quality-cross-a" />
          <span className="quality-cross quality-cross-b" />
        </div>
        <div className="quality-copy">
          <SectionHeading
            id="quality-title"
            eyebrow="ĐỊNH HƯỚNG CHẤT LƯỢNG"
            title="Kiểm tra theo yêu cầu của từng đơn hàng"
            description="Các nội dung được xác định theo bản vẽ, mục đích sử dụng và tiêu chí nghiệm thu đã thống nhất."
          />
          <ul className="quality-list">
            {qualityChecks.map((check) => <li key={check}><span><Check size={13} aria-hidden="true" /></span>{check}</li>)}
          </ul>
          <p className="quality-note">Tiêu chuẩn kỹ thuật hoặc chứng nhận chuyên ngành được xác định theo từng sản phẩm và hợp đồng cụ thể.</p>
        </div>
      </div>
    </section>
  )
}
