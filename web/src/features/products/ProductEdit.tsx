import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Product } from "@/api/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { productSchema, type ProductFormValues } from "./productSchema";
import { useProduct } from "./useProduct";
import { useUpdateProduct } from "./useUpdateProduct";
import { ApiError } from "@/api/ApiError";

// 1. Dış component: ürünü yükler, form ancak ürün gelince çizilir.
export function ProductEdit() {
    const { id } = useParams();
    const { data, isPending, isError, error } = useProduct(Number(id));

    if (isPending) return <h4>Yükleniyor...</h4>
    if (isError) return <h4>Hata: {error.message}</h4>
    if (!data) return <h4>Ürün bulunamadı</h4>

    return <ProductEditForm product={data} />
}

// 2. İç component: ürün burada kesin var, hook'lar koşulsuz çağrılır.
function ProductEditForm({ product }: { product: Product }) {
    const updateProduct = useUpdateProduct(Number(product.id));
    const navigate = useNavigate();

    const { register, handleSubmit, setError, formState: { errors } } = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: product.name,
            sku: product.sku,
            price: Number(product.price),
            stockQuantity: Number(product.stockQuantity),
        },
    })

    function onSubmit(values: ProductFormValues) {
        updateProduct.mutate(values, {
            onSuccess: () => navigate(`/urunler/${product.id}`),
            onError: (error) => {
                if (error instanceof ApiError && error.status === 409) {
                    setError('sku', { message: error.message })
                }
            },
        })
    }

    return (
        <section className="mx-auto max-w-2xl">
            <Card className="overflow-hidden">
                <CardHeader className="border-b bg-muted/30 px-6 py-6">
                    <CardTitle className="text-2xl">Ürünü düzenle</CardTitle>
                    <CardDescription>{product.name}</CardDescription>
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

                        {updateProduct.isError && !errors.sku && (
                            <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                                {updateProduct.error.message}
                            </p>
                        )}

                        <div className="flex justify-end border-t pt-5">
                            <Button type="submit" disabled={updateProduct.isPending}>
                                {updateProduct.isPending ? 'Kaydediliyor...' : 'Değişiklikleri kaydet'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </section>
    )
}
