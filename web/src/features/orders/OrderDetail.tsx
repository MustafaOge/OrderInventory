import { ReceiptText } from "lucide-react"
import { DetailLayout, DetailLoading, DetailMessage } from "@/components/DetailLayout"
import { Link, useParams } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { useOrder } from "./useOrder";

const statusText: Record<number, string> = { 1: 'Beklemede', 2: 'Onaylandı', 3: 'İptal edildi' }
const statusStyle: Record<number, string> = {
    1: 'bg-amber-100 text-amber-900',
    2: 'bg-emerald-100 text-emerald-900',
    3: 'bg-rose-100 text-rose-900',
}
const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })

export function OrderDetail() {
    const { id } = useParams()
    const { data, isPending, isError, error } = useOrder(Number(id));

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
            <DetailMessage>Sipariş bulunamadı</DetailMessage>

        )

    const status = Number(data.status)

    return (
        <DetailLayout>
            <Card className="gap-0 overflow-hidden rounded-2xl py-0">
                <header className="flex flex-wrap items-center justify-between gap-4 border-b p-5 sm:p-7">
                    <div className="flex items-center gap-4">
                        <ReceiptText aria-hidden className="size-12 shrink-0 rounded-xl bg-primary p-3 text-primary-foreground" />
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Sipariş #{data.id}</h1>
                            {data.createdAt && (
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {new Date(data.createdAt).toLocaleString('tr-TR', { dateStyle: 'long', timeStyle: 'short' })}
                                </p>
                            )}
                        </div>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-sm font-medium ${statusStyle[status] ?? 'bg-muted'}`}>
                        {statusText[status] ?? 'Durum bilinmiyor'}
                    </span>
                </header>

                <CardContent className="px-5 py-5 sm:px-7">
                    <h2 className="text-sm font-medium text-muted-foreground">Sipariş kalemleri</h2>
                    <ul className="divide-y">
                        {data.orderItems?.map(item => (
                            <li key={item.productId} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4 last:pb-0">
                                <Link to={`/urunler/${item.productId}`} className="font-medium underline-offset-4 hover:underline [overflow-wrap:anywhere]">
                                    {item.productDto?.name ?? `Ürün #${item.productId}`}
                                </Link>
                                <span className="text-sm tabular-nums text-muted-foreground">
                                    {item.quantity} × {currency.format(Number(item.unitPrice))}
                                </span>
                            </li>
                        ))}
                    </ul>
                </CardContent>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/30 p-5 sm:px-7">
                    <span className="font-medium">Toplam tutar</span>
                    <span className="text-2xl font-semibold tracking-tight">{currency.format(Number(data.totalAmount))}</span>
                </div>
            </Card>
        </DetailLayout>
    )
}
