import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";

export function useCreateOrder() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ productId, quantity }: { productId: number; quantity: number }) => {
            const { data, response } = await api.POST('/api/Order/CreateOrder', { body: { orderItems: [{ productId, quantity }] } })

            if (response.status === 404) throw new Error('Ürün bulunamadı, silinmiş olabilir')
            if (response.status === 409) throw new Error('Stok yetersiz')
            if (!response.ok) throw new Error(`Sipariş oluşturulamadı(HTTP ${response.status})`)

            if (!response.ok || !data) throw new Error(`Sipariş oluşturulamadı (HTTP ${response.status})`)

            return data.id
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
    })


}