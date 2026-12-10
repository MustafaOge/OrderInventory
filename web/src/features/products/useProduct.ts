import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'

export function useProduct(id: number) {
    return useQuery({

        queryKey: ['products', { id }],
        queryFn: async () => {
            const { data, response } = await api.GET('/api/Product/{id}', {
                params: { path: { id } },
            })
            if (response.status == 404) {
                return null;
            }
            else if (!response.ok || !data) {
                throw new Error(`Hata HTTP ${response.status}`)
            }
            return data
        },
    })
}
