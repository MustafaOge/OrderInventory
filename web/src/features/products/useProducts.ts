import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'

export function useProducts(pageNumber: number, pageSize: number) {
  return useQuery({
    // Sayfa değişince key değişir, TanStack Query yeni isteği kendisi atar
    queryKey: ['products', { pageNumber, pageSize }],
    queryFn: async () => {
      const { data, response } = await api.GET('/api/Product/GetAllProducts', {
        params: { query: { PageNumber: pageNumber, PageSize: pageSize } },
      })
      // openapi-fetch hata fırlatmaz, sonucu döner.
      // TanStack Query'nin isError'ı görmesi için burada fırlatıyoruz.
      // (Backend şemada sadece 200 tanımlı, bu yüzden `error` yerine status'a bakıyoruz.)
      if (!response.ok || !data) {
        throw new Error(`Ürünler alınamadı (HTTP ${response.status})`)
      }
      return data
    },
  })
}
