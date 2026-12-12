import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Link, useParams } from "react-router"
import { useProduct } from "./useProduct";

export function ProductDetail() {

    const { id } = useParams();
    const { data, isPending, isError, error } = useProduct(Number(id));

    const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
    if (isPending)
        return (
            <h4>Yükleniyor...</h4>
        )
    if (isError)
        return (
            <h4>Hata: {error.message}</h4>
        )
    if (!data)
        return (
            <h4>Ürün bulunamadı</h4>

        )

    return (
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">

            <Link to="/">← Ürünlere dön</Link>

            <Link to={`/urunler/${data.id}/duzenle`}>Düzenle</Link>

            <Card className="overflow-hidden rounded-2xl shadow-sm">

                <CardHeader className="space-y-3 border-b bg-muted/30 px-6 py-6">
                    <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl">{data.name}</CardTitle>
                    <CardDescription className="w-fit rounded-md bg-background px-2.5 py-1 font-mono text-xs">{data.sku}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
                    <div className="space-y-2 rounded-xl border bg-background p-4">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Fiyat</p>
                        <span className="text-2xl font-semibold tracking-tight">{currency.format(Number(data.price))}</span>
                    </div>
                    <div className="space-y-2 rounded-xl border bg-background p-4">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Stok durumu</p>
                        <span className={data.stockQuantity === 0 ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}>
                            {data.stockQuantity === 0 ? 'Stokta yok' : `Stok: ${data.stockQuantity}`}
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    )

}