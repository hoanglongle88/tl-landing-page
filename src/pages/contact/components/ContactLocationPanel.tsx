import { ArrowUpRight, MapPin } from 'lucide-react'
import { company } from '@/core/constants/company'
import { companyLocation, companyLocationDirectionsUrl, companyLocationGoogleMapsUrl, companyMapEmbedUrl } from '@/core/constants/contact'
import { Anchor } from '@/core/components/atoms/Link'

export function ContactLocationPanel() {
  return (
    <div className="contact-location-content">
      <p className="contact-company-name">{company.name}</p>
      <div className="contact-address">
        <MapPin size={18} aria-hidden="true" />
        <address>{companyLocation.address}</address>
      </div>
      <div className="contact-map-preview">
        <iframe
          title="Bản đồ vị trí Trường Long tại Cẩm Lệ, Đà Nẵng"
          src={companyMapEmbedUrl}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <Anchor className="contact-directions-link" href={companyLocationGoogleMapsUrl} target="_blank" rel="noreferrer">
        Xem vị trí trên Google Maps <ArrowUpRight size={16} aria-hidden="true" />
      </Anchor>
      <Anchor className="contact-directions-link" href={companyLocationDirectionsUrl} target="_blank" rel="noreferrer">
        Chỉ đường đến Trường Long <ArrowUpRight size={16} aria-hidden="true" />
      </Anchor>
    </div>
  )
}
