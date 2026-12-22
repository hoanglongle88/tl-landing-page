import type { AboutContent, ContactChannel, CooperationModel, ProcessStage, Product, ProductCategory, ProjectSlide } from '@/core/interface/company.interface'

export const company = {
  name: 'Công ty TNHH Xây lắp Sản xuất & Thương mại Dịch vụ Trường Long',
  shortName: 'TRƯỜNG LONG',
  englishName: 'TRUONG LONG COMPANY',
  tagline: 'Gia công cơ khí theo yêu cầu',
  description:
    'Nhận gia công theo bản vẽ kỹ thuật và sản xuất các sản phẩm cơ khí phục vụ hạ tầng, viễn thông, chiếu sáng và công trình công nghiệp.',
  contactChannels: [] as ContactChannel[],
}

export const products: Product[] = [
  {
    id: 'custom-fabrication',
    number: '01',
    title: 'Gia công cơ khí theo yêu cầu',
    description: 'Sản xuất theo đơn đặt hàng, kích thước, hình dạng và thông số được hai bên thống nhất.',
    application: 'Theo nhu cầu thực tế',
    image: '/images/sample-welding.jpg',
    imageAlt: 'Ảnh tham khảo thợ hàn đang gia công kết cấu kim loại',
    photoCredit: 'Collab Media / Pexels',
    photoSource: 'https://www.pexels.com/photo/a-worker-welding-metal-with-sparks-15059760/',
    detail: {
      slug: 'gia-cong-co-khi-theo-yeu-cau',
      applications: [
        'Sản phẩm đặt hàng theo kích thước và hình dạng riêng',
        'Cấu kiện cơ khí theo bản vẽ kỹ thuật',
        'Đơn hàng sử dụng vật tư do khách hàng cung cấp',
      ],
      fabricationScope: 'Phạm vi sản xuất, vật tư, thông số kỹ thuật và điều kiện bàn giao được trao đổi theo từng đơn hàng.',
    },
  },
  {
    id: 'monopole',
    number: '02',
    title: 'Cột anten Monopole',
    description: 'Gia công cấu kiện cột thép đơn thân theo bản vẽ và thông số kỹ thuật của khách hàng.',
    application: 'Viễn thông · Truyền dẫn',
    image: '/images/sample-monopole.jpg',
    imageAlt: 'Ảnh tham khảo tháp kim loại dùng cho hạ tầng viễn thông',
    photoCredit: 'Ahnaf Piash / Pexels',
    photoSource: 'https://www.pexels.com/photo/steel-telecommunication-tower-transmission-11241529/',
    detail: {
      slug: 'cot-anten-monopole',
      applications: [
        'Hệ thống trạm thu phát sóng viễn thông',
        'Hạ tầng truyền dẫn tín hiệu',
        'Công trình lắp đặt anten và thiết bị liên lạc',
      ],
      fabricationScope: 'Sản xuất cấu kiện cột anten theo bản vẽ và thông số kỹ thuật của khách hàng.',
    },
  },
  {
    id: 'raising-pole',
    number: '03',
    title: 'Cột đèn nâng hạ',
    description: 'Chế tạo sản phẩm và cấu kiện cơ khí theo thiết kế được cung cấp.',
    application: 'Chiếu sáng · Sân bãi',
    image: '/images/sample-raising-pole.jpg',
    imageAlt: 'Ảnh tham khảo cột đèn đường hiện đại',
    photoCredit: 'Willian Santos / Pexels',
    photoSource: 'https://www.pexels.com/photo/modern-streetlamp-under-cloudy-blue-sky-7444092/',
    detail: {
      slug: 'cot-den-nang-ha',
      applications: [
        'Chiếu sáng khu công nghiệp',
        'Chiếu sáng quảng trường và khu vực công cộng',
        'Chiếu sáng sân bãi, khuôn viên và công trình hạ tầng',
      ],
      fabricationScope: 'Chế tạo sản phẩm và cấu kiện cơ khí theo thiết kế được cung cấp.',
    },
  },
  {
    id: 'traffic-pole',
    number: '04',
    title: 'Cột đèn tín hiệu giao thông',
    description: 'Sản xuất thân cột, cấu kiện và bộ phận cơ khí theo bản vẽ đã thống nhất.',
    application: 'Giao thông · Đô thị',
    image: '/images/sample-traffic-pole.jpg',
    imageAlt: 'Ảnh tham khảo cột đèn tín hiệu tại nút giao',
    photoCredit: 'Oscar Portan / Pexels',
    photoSource: 'https://www.pexels.com/photo/orange-traffic-light-pole-6838383/',
    detail: {
      slug: 'cot-den-tin-hieu-giao-thong',
      applications: [
        'Hệ thống điều khiển giao thông tại nút giao',
        'Công trình giao thông đô thị',
        'Dự án nâng cấp và cải tạo hạ tầng giao thông',
      ],
      fabricationScope: 'Sản xuất thân cột, cấu kiện và các bộ phận cơ khí theo bản vẽ được thống nhất.',
    },
  },
  {
    id: 'manhole-cover',
    number: '05',
    title: 'Nắp cống',
    description: 'Gia công theo kích thước, hình dạng và vật liệu phù hợp mục đích sử dụng.',
    application: 'Thoát nước · Hạ tầng',
    image: '/images/sample-manhole-cover.jpg',
    imageAlt: 'Ảnh tham khảo nắp cống kim loại trên vỉa hè',
    photoCredit: 'Connor Scott McManus / Pexels',
    photoSource: 'https://www.pexels.com/photo/close-up-of-a-cast-iron-manhole-cover-18502586/',
    detail: {
      slug: 'nap-cong',
      applications: [
        'Hệ thống thoát nước đô thị',
        'Công trình hạ tầng kỹ thuật',
        'Khu dân cư và khu công nghiệp',
      ],
      fabricationScope: 'Gia công theo kích thước, hình dạng và thiết kế đặt hàng.',
    },
  },
  {
    id: 'trash-screen',
    number: '06',
    title: 'Song chắn rác',
    description: 'Sản xuất song chắn rác và nắp chắn rác theo quy cách công trình.',
    application: 'Thoát nước · Công nghiệp',
    image: '/images/sample-trash-grate.jpg',
    imageAlt: 'Ảnh tham khảo song chắn rác thoát nước trên đường phố',
    photoCredit: 'Phalgunn Maharishi / Pexels',
    photoSource: 'https://www.pexels.com/photo/urban-street-drainage-grate-in-black-and-white-38895586/',
    detail: {
      slug: 'song-chan-rac',
      applications: [
        'Hệ thống thoát nước mặt đường',
        'Hệ thống thoát nước khu dân cư',
        'Công trình hạ tầng đô thị và công nghiệp',
      ],
      fabricationScope: 'Gia công song chắn rác và nắp chắn rác theo kích thước, hình dạng và kết cấu do khách hàng yêu cầu.',
    },
  },
  {
    id: 'lighting-cabinet',
    number: '07',
    title: 'Vỏ tủ điều khiển chiếu sáng',
    description: 'Gia công phần vỏ, cánh tủ, khung đỡ và chi tiết cơ khí liên quan theo bản vẽ.',
    application: 'Chiếu sáng công cộng',
    image: '/images/sample-cabinet.jpg',
    imageAlt: 'Ảnh tham khảo vỏ tủ kim loại lắp ngoài trời',
    photoCredit: 'Ready Made / Pexels',
    photoSource: 'https://www.pexels.com/photo/industrial-power-cabinet-installed-on-street-3964849/',
    detail: {
      slug: 'vo-tu-dieu-khien-chieu-sang',
      applications: [
        'Hệ thống chiếu sáng công cộng',
        'Hệ thống chiếu sáng đường phố',
        'Công trình chiếu sáng công nghiệp',
      ],
      fabricationScope: 'Vỏ tủ, cánh tủ, khung đỡ và các chi tiết cơ khí liên quan theo thiết kế.',
    },
  },
]

export const productCategories: ProductCategory[] = [
  {
    id: 'gia-cong-theo-yeu-cau',
    title: 'Gia công theo yêu cầu',
    description: 'Sản xuất trọn gói theo đơn đặt hàng hoặc gia công theo bản vẽ và vật tư do đối tác cung cấp.',
    productIds: ['custom-fabrication'],
  },
  {
    id: 'vien-thong',
    title: 'Viễn thông',
    description: 'Cấu kiện cột anten monopole gia công theo bản vẽ và thông số kỹ thuật được thống nhất.',
    productIds: ['monopole'],
  },
  {
    id: 'chieu-sang',
    title: 'Chiếu sáng',
    description: 'Cột dàn đèn nâng hạ và vỏ tủ điều khiển chiếu sáng theo yêu cầu từng công trình.',
    productIds: ['raising-pole', 'lighting-cabinet'],
  },
  {
    id: 'giao-thong',
    title: 'Giao thông',
    description: 'Cột đèn tín hiệu giao thông sản xuất theo bản vẽ và yêu cầu kỹ thuật.',
    productIds: ['traffic-pole'],
  },
  {
    id: 'thoat-nuoc-ha-tang',
    title: 'Thoát nước và hạ tầng',
    description: 'Nắp cống và song chắn rác theo kích thước, hình dạng và quy cách công trình.',
    productIds: ['manhole-cover', 'trash-screen'],
  },
]

export const projectSlides: ProjectSlide[] = [
  {
    id: 'metal-fabrication-sample',
    title: 'Gia công kết cấu kim loại',
    category: 'ẢNH THAM KHẢO · GIA CÔNG',
    description: 'Hình ảnh minh họa thao tác hàn kim loại; không phải ảnh nhà xưởng hay sản phẩm của Trường Long.',
    image: '/images/sample-welding.jpg',
    alt: 'Thợ hàn đang gia công dầm kim loại trong xưởng',
    photoCredit: 'Collab Media / Pexels',
    photoSource: 'https://www.pexels.com/photo/a-worker-welding-metal-with-sparks-15059760/',
  },
  {
    id: 'telecom-tower-sample',
    title: 'Kết cấu tháp viễn thông',
    category: 'ẢNH THAM KHẢO · VIỄN THÔNG',
    description: 'Ảnh tháp anten tham khảo cho nhóm hạ tầng viễn thông; không đại diện cho công trình Trường Long.',
    image: '/images/sample-antenna-tower.jpg',
    alt: 'Tháp anten viễn thông bằng kim loại nhìn từ dưới lên',
    photoCredit: 'Rafael Quaty / Pexels',
    photoSource: 'https://www.pexels.com/photo/a-red-metal-tower-antenna-7275023/',
  },
  {
    id: 'manhole-cover-sample',
    title: 'Nắp cống kim loại',
    category: 'ẢNH THAM KHẢO · HẠ TẦNG',
    description: 'Ảnh tham khảo một mẫu nắp cống trên vỉa hè; quy cách thực tế phụ thuộc bản vẽ và đơn hàng.',
    image: '/images/sample-manhole-cover.jpg',
    alt: 'Cận cảnh nắp cống gang có họa tiết trên mặt đường',
    photoCredit: 'Connor Scott McManus / Pexels',
    photoSource: 'https://www.pexels.com/photo/close-up-of-a-cast-iron-manhole-cover-18502586/',
  },
  {
    id: 'control-cabinet-sample',
    title: 'Vỏ tủ điều khiển ngoài trời',
    category: 'ẢNH THAM KHẢO · VỎ TỦ',
    description: 'Ảnh minh họa tủ điện lắp ngoài trời. Trường Long nhận gia công phần vỏ và kết cấu cơ khí theo thỏa thuận.',
    image: '/images/sample-cabinet.jpg',
    alt: 'Vỏ tủ điện kim loại lắp ngoài trời cạnh tường gạch',
    photoCredit: 'Ready Made / Pexels',
    photoSource: 'https://www.pexels.com/photo/industrial-power-cabinet-installed-on-street-3964849/',
  },
]

export const cooperationModels: CooperationModel[] = [
  {
    number: '01',
    title: 'Gia công trọn gói',
    description: 'Thống nhất yêu cầu, vật tư, khối lượng và tiến độ cho đơn hàng.',
  },
  {
    number: '02',
    title: 'Sản xuất theo bản vẽ',
    description: 'Tiếp nhận bản vẽ kỹ thuật, kích thước và thông số do khách hàng cung cấp.',
  },
  {
    number: '03',
    title: 'Vật tư từ đối tác',
    description: 'Nhận gia công với nguồn vật tư do đối tác cung cấp theo phạm vi đã thống nhất.',
  },
]

export const aboutContent: AboutContent = {
  overview:
    'Công ty TNHH Xây lắp Sản xuất & Thương mại Dịch vụ Trường Long hoạt động trong lĩnh vực gia công cơ khí, nhận sản xuất sản phẩm theo đơn đặt hàng, bản vẽ kỹ thuật và yêu cầu riêng của khách hàng.',
  approach:
    'Trường Long hướng tới sự hợp tác dựa trên chất lượng sản phẩm và nhu cầu thực tế. Phạm vi, yêu cầu kỹ thuật, vật tư và điều kiện thực hiện được hai bên trao đổi, thống nhất theo từng đơn hàng.',
  sectors: ['Hạ tầng giao thông', 'Viễn thông', 'Chiếu sáng', 'Công trình công nghiệp'],
  cooperationModels,
  collaborationPoints: [
    'Phạm vi gia công và bản vẽ kỹ thuật',
    'Chủng loại, quy cách và nguồn vật tư',
    'Số lượng, tiến độ và điều kiện bàn giao',
  ],
  vision:
    'Hướng tới trở thành đối tác gia công cơ khí đáng tin cậy cho doanh nghiệp, nhà thầu và chủ đầu tư; từng bước nâng cao năng lực sản xuất và phát triển các mối quan hệ hợp tác bền vững.',
  mission:
    'Cung cấp sản phẩm và giải pháp gia công phù hợp với yêu cầu kỹ thuật, công năng sử dụng và ngân sách của khách hàng; lấy sự hài lòng của khách hàng làm định hướng trong quá trình hợp tác.',
  coreValues: [
    { title: 'Chất lượng', description: 'Chú trọng độ chính xác và khả năng đáp ứng yêu cầu kỹ thuật.' },
    { title: 'Uy tín', description: 'Xây dựng sự tin tưởng thông qua trách nhiệm trong hợp tác.' },
    { title: 'Linh hoạt', description: 'Tiếp nhận yêu cầu gia công theo thiết kế và nhu cầu thực tế.' },
    { title: 'Hợp tác', description: 'Đồng hành cùng khách hàng và đối tác trong quá trình thực hiện đơn hàng.' },
    { title: 'Phát triển', description: 'Hướng tới cải tiến quy trình và nâng cao năng lực sản xuất.' },
  ],
  heroImage: {
    src: '/images/sample-welding.jpg',
    alt: 'Ảnh tham khảo thao tác hàn trên kết cấu kim loại',
    caption: 'Ảnh tham khảo, không phải nhà xưởng hay sản phẩm đã bàn giao của Trường Long.',
    photoCredit: 'Collab Media / Pexels',
    photoSource: 'https://www.pexels.com/photo/a-worker-welding-metal-with-sparks-15059760/',
  },
}

export const processStages: ProcessStage[] = [
  { number: '01', title: 'Tiếp nhận yêu cầu', description: 'Sản phẩm, bản vẽ, vật liệu, số lượng và tiến độ dự kiến.' },
  { number: '02', title: 'Rà soát kỹ thuật', description: 'Phạm vi gia công, yêu cầu vật tư và điều kiện liên quan.' },
  { number: '03', title: 'Thống nhất phương án', description: 'Trao đổi báo giá, khối lượng, tiến độ và điều kiện giao nhận.' },
  { number: '04', title: 'Tổ chức gia công', description: 'Triển khai theo bản vẽ và các nội dung hai bên đã thống nhất.' },
  { number: '05', title: 'Kiểm tra, nghiệm thu', description: 'Đối chiếu kích thước, số lượng, ngoại quan và tiêu chí đơn hàng.' },
  { number: '06', title: 'Bàn giao sản phẩm', description: 'Bàn giao theo thỏa thuận và tiếp nhận phản hồi của khách hàng.' },
]

export const qualityChecks = [
  'Đối chiếu chủng loại, quy cách vật tư đầu vào',
  'Rà soát bản vẽ kỹ thuật trước khi sản xuất',
  'Kiểm tra kích thước trong quá trình gia công',
  'Kiểm tra ngoại quan và tình trạng hoàn thiện',
  'Đối chiếu số lượng và yêu cầu nghiệm thu',
]

export const reasons = [
  { number: '01', title: 'Theo nhu cầu thực tế', description: 'Tiếp nhận yêu cầu gia công theo thiết kế và mục đích sử dụng.' },
  { number: '02', title: 'Nhiều nhóm sản phẩm', description: 'Phục vụ hạ tầng giao thông, viễn thông, chiếu sáng và thoát nước.' },
  { number: '03', title: 'Hình thức linh hoạt', description: 'Có thể trao đổi gia công trọn gói hoặc theo vật tư đối tác cung cấp.' },
  { number: '04', title: 'Hướng tới hợp tác dài lâu', description: 'Cùng thống nhất yêu cầu rõ ràng trong quá trình thực hiện đơn hàng.' },
]
