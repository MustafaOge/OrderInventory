import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";

export function useDeleteProduct() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            const { response } = await api.DELETE('/api/Product/{id}', { params: { path: { id } } })

            if (response.status === 401) throw new Error('Oturum geçersiz, yeniden giriş yapın')
            if (response.status === 404) throw new Error('Silinecek ürün bulunamadı')
            if (!response.ok) throw new Error(`Ürün silinemedi (HTTP ${response.status})`)
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
    })
}