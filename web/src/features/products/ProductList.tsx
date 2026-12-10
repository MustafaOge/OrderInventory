import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { Product } from '@/api/client'
import { useProducts } from './useProducts'
import { Link } from 'react-router'

const PAGE_SIZE = 12

const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })

export function ProductList() {
  const { data, isPending, isError, error, refetch, isFetching } = useProducts(1, PAGE_SIZE)

  if (isPending) {
    return (
      <ProductGrid>
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-36 rounded-xl" />
        ))}
      </ProductGrid>
    )
  }

  if (isError) {
    return (
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle>Bir şeyler ters gitti</CardTitle>
          <CardDescription>{error.message}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? 'Deneniyor...' : 'Tekrar dene'}
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (data.items.length === 0) {
    return <p className="text-muted-foreground">Henüz ürün yok.</p>
  }

  return (
    <>
      <p className="mb-4 text-sm text-muted-foreground">
        Toplam {data.totalCount} ürün
      </p>
      <ProductGrid>
        {data.items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductGrid>
    </>
  )
}

function ProductCard({ product }: { product: Product }) {
  // Şemada sayılar "number | string" geliyor (bkz. backend NumberHandling), bu yüzden Number()
  const stock = Number(product.stockQuantity)

  return (
    <Link to={`/urunler/${product.id}`}>
      <Card>
        <CardHeader>
          <CardTitle>{product.name}</CardTitle>
          <CardDescription>{product.sku}</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <span className="text-lg font-semibold">{currency.format(Number(product.price))}</span>
          <span className={stock === 0 ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}>
            {stock === 0 ? 'Stokta yok' : `Stok: ${stock}`}
          </span>
        </CardContent>
      </Card>
    </Link>
  )
}

function ProductGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
}
