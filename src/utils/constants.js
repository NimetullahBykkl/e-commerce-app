export const BASE_URL = 'https://fakestoreapi.com'

export const CATEGORY_LABELS = {
  all: 'Tümü',
  electronics: '💻 Elektronik',
  jewelery: '💎 Mücevher',
  "men's clothing": '👔 Erkek Giyim',
  "women's clothing": '👗 Kadın Giyim',
}

export const SORT_OPTIONS = [
  { value: 'default',    label: 'Varsayılan' },
  { value: 'price-asc',  label: 'Fiyat: Düşükten Yükseğe' },
  { value: 'price-desc', label: 'Fiyat: Yüksekten Düşüğe' },
  { value: 'rating',     label: 'En Yüksek Puan' },
  { value: 'name',       label: 'İsme Göre (A-Z)' },
]

export const FREE_SHIPPING_THRESHOLD = 500
