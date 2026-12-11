import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductFormValues } from "./productSchema";
import { api } from '@/api/client'

export function useCreateProduct() {

    const queryClient = useQueryClient();


    return useMutation({
        mutationFn: async (values: ProductFormValues) => {    // mutate(5) deyince burası çalışır
            const { response } = await api.POST('/api/Product/CreateProduct', { body: values })

            if (response.status === 409) throw new Error('Bu SKU zaten kayıtlı')
            if (!response.ok) throw new Error(`Ürün eklenemedi (HTTP ${response.status})`)
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
    })
}