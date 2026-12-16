import createClient from 'openapi-fetch'
import type { components, paths } from './schema'

// Backend'deki tüm endpoint'leri bilen fetch.
// Yollar zaten /api ile başladığı için baseUrl boş: istekler Vite proxy'sinden geçer.
export const api = createClient<paths>()

let accessToken: string | null = null

export function setAccessToken(value: string | null) {
    accessToken = value
}

api.use({
    onRequest({ request }) {                                // her istek gitmeden önce çalışır
        if (accessToken) request.headers.set('Authorization', `Bearer ${accessToken}`)
        return request
    },
})

// Sık kullanılan DTO'lar için kısa isimler (elle yazılmadı, şemadan geliyor)
export type Product = components['schemas']['ProductDto']
export type PagedProducts = components['schemas']['PagedResultOfProductDto']
