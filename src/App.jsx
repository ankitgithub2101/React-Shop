import './App.css'
import About from './Components/About';
import Home from './Components/Home'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import ColorProvider  from './Components/ColorPalate/ColorContext';
import Products from './Components/Shop/Products';
import ProductDetails from './Components/Shop/ProductDetails';
import { CartProvider } from './Components/Shop/CartContext';
import Cart from './Components/Shop/Cart';
import Checkout from './Components/Shop/Chekout';
import OrderSuccess from './Components/Shop/OrderSuccess';
import Category from './Components/Shop/Category';
function App() {
  return (
    <>
      <BrowserRouter>
       <CartProvider>
         <ColorProvider>
          <Navbar/>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/products' element={<Products/>}/>
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/product-details/:productId' element={<ProductDetails/>}/>
            <Route path='/checkout' element={<Checkout/>}/>
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/category/:category" element={<Category />} />
          </Routes>
        </ColorProvider>
       </CartProvider>
      </BrowserRouter>
    </>
  )
}

export default App
