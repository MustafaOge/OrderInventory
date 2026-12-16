import { ProductList } from '@/features/products/ProductList'
import { Button } from '@/components/ui/button'
import { Login } from '@/features/auth/Login'
import { Route, Routes, Link } from 'react-router'
import { ProductDetail } from './features/products/productDetail'
import { ProductCreate } from './features/products/ProductCreate'
import { ProductEdit } from './features/products/ProductEdit'
import { OrderDetail } from './features/orders/OrderDetail'
import { useAuth } from './features/auth/AuthContext'
import { RequireAuth } from './features/auth/RequireAuth'

function App() {

  const { token, setToken } = useAuth()

  return (
    <main className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <nav
          aria-label="Ana navigasyon"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        >
          <Link to="/" className="text-lg font-semibold tracking-tight">
            OrderInventory
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Ürünler
            </Link>
            {token && <Link
              to="/urunler/yeni"
              className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Yeni ürün ekle
            </Link>}
            {token ? (
              <Button type="button" variant="ghost" onClick={() => setToken(null)}>
                Çıkış yap
              </Button>
            ) : (
              <Button asChild variant="ghost">
                <Link to="/giris">Giriş yap</Link>
              </Button>
            )}
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/urunler/:id" element={<ProductDetail />} />
          <Route path="/urunler/yeni" element={<RequireAuth><ProductCreate /></RequireAuth>} />
          <Route path="/urunler/:id/duzenle" element={<RequireAuth><ProductEdit /></RequireAuth>} />
          <Route path="/giris" element={<Login />} />
          <Route path="/siparisler/:id" element={<OrderDetail />} />

          <Route path="*" element={<h5>Bulunamadı</h5>} />
        </Routes>
      </div>
    </main>
  )
}

export default App
