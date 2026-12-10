import { ProductList } from '@/features/products/ProductList'
import { Route, Routes } from 'react-router'
import { ProductDetail } from './features/products/productDetail'

function App() {

  return (

    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="/urunler/:id" element={<ProductDetail />} />
      <Route path="*" element={<h5>Bulunamadı</h5>} />
    </Routes>
  )
}

export default App
