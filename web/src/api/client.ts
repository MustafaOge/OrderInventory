import createClient from 'openapi-fetch'
import type { components, paths } from './schema'

// Backend'deki tüm endpoint'leri bilen fetch.
// VITE_API_URL canlıda backend'in adresidir. Yerelde boştur: istekler Vite proxy'sinden geçer.
export const api = createClient<paths>({ baseUrl: import.meta.env.VITE_API_URL })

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
