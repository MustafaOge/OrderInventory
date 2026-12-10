import createClient from 'openapi-fetch'
import type { components, paths } from './schema'

// Backend'deki tüm endpoint'leri bilen fetch.
// Yollar zaten /api ile başladığı için baseUrl boş: istekler Vite proxy'sinden geçer.
export const api = createClient<paths>()

// Sık kullanılan DTO'lar için kısa isimler (elle yazılmadı, şemadan geliyor)
export type Product = components['schemas']['ProductDto']
export type PagedProducts = components['schemas']['PagedResultOfProductDto']
