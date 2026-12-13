import type { Product } from "@/api/client";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useCreateOrder } from "./useCreateOrder";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router";

const orderSchema = z.object({
    quantity: z.number('Adet bir sayı olmalı').int('Tam sayı olmalı').min(1, 'En az 1 olmalı'),

})
type OrderFormValues = z.infer<typeof orderSchema>

export function OrderCreateForm({ product }: { product: Product }) {

    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors } } = useForm<OrderFormValues>({
        resolver: zodResolver(orderSchema),
        defaultValues: { quantity: 1 },
    })

    const createOrder = useCreateOrder();

    function onSubmit(values: OrderFormValues) {
        createOrder.mutate(
            { productId: Number(product.id), quantity: values.quantity },
            { onSuccess: (orderId) => navigate(`/siparisler/${orderId}`) },
        )
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
            <Label htmlFor="quantity">Adet</Label>
            <Input id="quantity" type="number" aria-invalid={!!errors.quantity} {...register('quantity', { valueAsNumber: true })} />
            {errors.quantity && <p className="text-sm text-destructive">{errors.quantity.message}</p>}

            <Button type="submit" disabled={createOrder.isPending}>
                {createOrder.isPending ? 'Gönderiliyor...' : 'Sipariş ver'}
            </Button>
            {createOrder.isError && <p className="text-sm text-destructive">{createOrder.error.message}</p>}

        </form>
    )


}