export type Product = {
  id: string
  number: string
  title: string
  description: string
  application: string
  image: string
  imageAlt: string
  photoCredit: string
  photoSource: string
  detail?: ProductDetailContent
}

export type ProductDetailContent = {
  slug: string
  applications: string[]
  fabricationScope: string
}

export type ProductCategory = {
  id: string
  title: string
  description?: string
  productIds: string[]
}

export type ProjectSlide = {
  id: string
  title: string
  category: string
  description: string
  image: string
  alt: string
  photoCredit: string
  photoSource: string
}

export type CooperationModel = {
  number: string
  title: string
  description: string
}

export type AboutValue = {
  title: string
  description: string
}

export type AboutContent = {
  overview: string
  approach: string
  sectors: string[]
  cooperationModels: CooperationModel[]
  collaborationPoints: string[]
  vision: string
  mission: string
  coreValues: AboutValue[]
  heroImage: {
    src: string
    alt: string
    caption: string
    photoCredit: string
    photoSource: string
  }
}

export type ProcessStage = {
  number: string
  title: string
  description: string
}

export type ContactChannel = {
  label: string
  value: string
  href: string
}
