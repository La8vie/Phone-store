import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import Checkout from './components/Checkout';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <Router>
      <CartProvider>
        <main className="min-h-screen bg-[#EAEDED] font-[Inter]">
          <Navbar />
          <CartDrawer />

          <Routes>
            <Route path="/" element={
              <>
                <Home />
                {/* Product Grid Section */}
                <div className="bg-white py-8 border-t border-gray-200 mt-8">
                  <ProductGrid />
                </div>
              </>
            } />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>

          <Footer />
        </main>
      </CartProvider>
    </Router>
  );
}

export default App;
