import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { productSchema, type ProductFormValues } from './productSchema'
import { useNavigate } from 'react-router'
import { useCreateProduct } from './useCreateProduct'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ProductCreate() {
    const { register, handleSubmit, formState: { errors } } = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema),
    })

    const createProduct = useCreateProduct()
    const navigate = useNavigate()

    function onSubmit(values: ProductFormValues) {
        createProduct.mutate(values, { onSuccess: () => navigate('/') })

    }

    return (
        <section className="mx-auto max-w-2xl">
            <Card className="overflow-hidden">
                <CardHeader className="border-b bg-muted/30 px-6 py-6">
                    <CardTitle className="text-2xl">Yeni ürün ekle</CardTitle>
                    <CardDescription>
                        Ürün bilgilerini doldurarak envanterinize yeni bir kayıt ekleyin.
                    </CardDescription>
                </CardHeader>
                <CardContent className="px-6 py-6">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="name">Ürün adı</Label>
                                <Input id="name" aria-invalid={!!errors.name} {...register('name')} />
                                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                            </div>

                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="sku">SKU</Label>
                                <Input id="sku" aria-invalid={!!errors.sku} {...register('sku')} />
                                {errors.sku && <p className="text-sm text-destructive">{errors.sku.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="price">Ürün ücreti</Label>
                                <Input id="price" type="number" step="0.01" aria-invalid={!!errors.price} {...register('price', { valueAsNumber: true })} />
                                {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="stockQuantity">Ürün stok miktarı</Label>
                                <Input id="stockQuantity" type="number" aria-invalid={!!errors.stockQuantity} {...register('stockQuantity', { valueAsNumber: true })} />
                                {errors.stockQuantity && <p className="text-sm text-destructive">{errors.stockQuantity.message}</p>}
                            </div>
                        </div>

                        {createProduct.isError && (
                            <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                                {createProduct.error.message}
                            </p>
                        )}

                        <div className="flex justify-end border-t pt-5">
                            <Button type="submit" disabled={createProduct.isPending}>
                                {createProduct.isPending ? 'Kaydediliyor...' : 'Ürünü kaydet'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </section>
    )
}