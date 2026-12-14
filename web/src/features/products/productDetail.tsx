import { Button } from "@/components/ui/button"
import { Package, Pencil, ShoppingBag, Trash2 } from "lucide-react"
import { DetailLayout, DetailLoading, DetailMessage } from "@/components/DetailLayout"
import { Card, CardContent } from "@/components/ui/card"
import { Link, useNavigate, useParams } from "react-router"
import { useProduct } from "./useProduct";
import { useDeleteProduct } from "./useDeleteProduct";
import { OrderCreateForm } from "@/features/orders/OrderCreateForm";
import { useAuth } from "../auth/AuthContext"

export function ProductDetail() {

    const { id } = useParams();
    const { data, isPending, isError, error } = useProduct(Number(id));

    const deleteProduct = useDeleteProduct()
    const navigate = useNavigate();

    const { token } = useAuth();

    const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
    if (isPending)
        return (
            <DetailLoading />
        )
    if (isError)
        return (
            <DetailMessage>Hata: {error.message}</DetailMessage>
        )
    if (!data)
        return (
            <DetailMessage>Ürün bulunamadı</DetailMessage>

        )

    function handleDelete() {
        if (!confirm(`${data?.name} silinsin mi?`)) return   // İptal → hiçbir şey yapma
        deleteProduct.mutate(Number(data?.id), { onSuccess: () => navigate('/') })
    }


    return (
        <DetailLayout actions={

            token && (<div className="flex gap-2">
                <Button asChild variant="outline" size="sm">
                    <Link to={`/urunler/${data.id}/duzenle`}><Pencil aria-hidden /> Düzenle</Link>
                </Button>
                <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={handleDelete} disabled={deleteProduct.isPending}>
                    <Trash2 aria-hidden /> {deleteProduct.isPending ? 'Siliniyor...' : 'Sil'}
                </Button>
            </div>)
        }>
            {deleteProduct.isError && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{deleteProduct.error.message}</p>}

            <Card className="gap-0 overflow-hidden rounded-2xl py-0">
                <header className="flex items-center gap-4 p-5 sm:p-7">
                    <Package aria-hidden className="size-12 shrink-0 rounded-xl bg-primary p-3 text-primary-foreground" />
                    <div className="min-w-0 [overflow-wrap:anywhere]">
                        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{data.name}</h1>
                        <p className="mt-1 font-mono text-sm text-muted-foreground">{data.sku}</p>
                    </div>
                </header>
                <dl className="grid gap-5 border-t bg-muted/30 p-5 sm:grid-cols-2 sm:p-7">
                    <div>
                        <dt className="text-sm text-muted-foreground">Birim fiyat</dt>
                        <dd className="mt-1 text-2xl font-semibold tracking-tight">{currency.format(Number(data.price))}</dd>
                    </div>
                    <div className="sm:border-l sm:pl-7">
                        <dt className="text-sm text-muted-foreground">Stok durumu</dt>
                        <dd className={`mt-2 w-fit rounded-full px-3 py-1 text-sm font-medium ${data.stockQuantity === 0 ? 'bg-rose-100 text-rose-900' : 'bg-emerald-100 text-emerald-900'}`}>
                            {data.stockQuantity === 0 ? 'Stokta yok' : `${data.stockQuantity} adet`}
                        </dd>
                    </div>
                </dl>
            </Card>

            <Card className="rounded-2xl">
                <CardContent className="space-y-4 px-5 sm:px-7">
                    <h2 className="flex items-center gap-2 text-lg font-semibold">
                        <ShoppingBag aria-hidden className="size-5" /> Yeni sipariş
                    </h2>
                    <OrderCreateForm product={data} />
                </CardContent>
            </Card>
        </DetailLayout>
    )
}
