import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductFormValues } from "./productSchema";
import { api } from '@/api/client'
import { ApiError } from "@/api/ApiError";

export function useUpdateProduct(id: number) {

    const queryClient = useQueryClient();


    return useMutation({
        mutationFn: async (values: ProductFormValues) => {
            const { response } = await api.PUT('/api/Product/UpdateProduct', { body: { id, ...values } })

            if (response.status === 401) throw new Error('Oturum geçersiz, yeniden giriş yapın')
            if (response.status === 404) throw new ApiError(404, 'Ürün bulunamadı, silinmiş olabilir')
            if (response.status === 409) throw new ApiError(409, 'Bu SKU zaten kayıtlı')
            if (!response.ok) throw new Error(`Ürün güncellenemedi (HTTP ${response.status})`)
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
    })
}