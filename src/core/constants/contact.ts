export const companyLocation = {
  address: '254J+GXV, Đường Số 2, Cẩm Lệ, Đà Nẵng, Vietnam',
  latitude: 16.0063538,
  longitude: 108.1824294,
} as const

const coordinates = `${companyLocation.latitude},${companyLocation.longitude}`

const mapEmbedParams = new URLSearchParams({
  q: coordinates,
  z: '16',
  output: 'embed',
})

export const companyMapEmbedUrl = `https://maps.google.com/maps?${mapEmbedParams.toString()}`

const directionsParams = new URLSearchParams({
  api: '1',
  destination: coordinates,
})

export const companyLocationDirectionsUrl = `https://www.google.com/maps/dir/?${directionsParams.toString()}`

export const companyLocationGoogleMapsUrl =
  'https://www.google.com/maps/place/C%C3%B4ng+Ty+K%E1%BA%BFt+C%E1%BA%A5u+Th%C3%A9p+Tr%C6%B0%E1%BB%9Dng+Long/@16.0076842,108.1838993,16z/data=!3m1!4b1!4m6!3m5!1s0x31421bcec158f497:0xe5c1c566ea47e023!8m2!3d16.0063538!4d108.1824294!16s%2Fg%2F1hc2jy8qg?entry=ttu'
