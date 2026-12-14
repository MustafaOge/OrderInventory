import { api } from '@/api/client'
import type { components } from '@/api/schema'
import { useMutation } from '@tanstack/react-query'

export type LoginRequest = components['schemas']['LoginRequest']

export function useLogin() {
  return useMutation({
    gcTime: 0,
    mutationFn: async (body: LoginRequest) => {
      const { data, response } = await api.POST('/api/Auth/Login', { body }).catch((error: unknown) => {
        if (error instanceof SyntaxError) {
          throw new Error('Giriş yanıtı okunamadı')
        }

        throw new Error('Sunucuya ulaşılamadı')
      })

      if (response.status === 401) {
        throw new Error('E-posta veya şifre hatalı')
      }

      if (response.status === 502 || response.status === 504) {
        throw new Error('Sunucuya ulaşılamadı')
      }

      if (!response.ok) {
        throw new Error(`Giriş yapılamadı (HTTP ${response.status})`)
      }

      if (typeof data?.accessToken !== 'string' || !data.accessToken.trim()) {
        throw new Error('Giriş yanıtında token bulunamadı')
      }

      return data.accessToken
    },
  })
}
