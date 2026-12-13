import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'

export function useOrder(id: number) {
    return useQuery({

        queryKey: ['orders', { id }],
        queryFn: async () => {
            const { data, response } = await api.GET('/api/Order/{id}', {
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
