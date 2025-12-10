
import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import Payment from './components/Payment'
import Login from './components/Login'
import Home from './components/Home'
import Contact from './components/Contact'
import About from './components/About'

export default function App() {
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item))
      alert(`${product.name} quantity updated in cart!`)
    } else {
      setCart([...cart, {...product, quantity: 1}])
      alert(`${product.name} added to cart!`)
    }
  }

  const updateCart = (id, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.id !== id))
    } else {
      setCart(cart.map(item => item.id === id ? {...item, quantity} : item))
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (!user) {
    return <Login onLogin={setUser} />
  }

  const buyNow = (product) => {
    setShowPayment(true)
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home addToCart={addToCart} buyNow={buyNow} />
      case 'products':
        return <ProductList addToCart={addToCart} buyNow={buyNow} />
      case 'contact':
        return <Contact />
      case 'about':
        return <About />
      default:
        return <Home addToCart={addToCart} buyNow={buyNow} />
    }
  }

  return (
    <>
      <Header 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setShowCart(true)} 
        onLogout={() => setUser(null)}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      {renderPage()}
      <Footer />
      {showCart && <Cart cart={cart} updateCart={updateCart} close={() => setShowCart(false)} onCheckout={() => {setShowCart(false); setShowPayment(true)}} />}
      {showPayment && <Payment total={total} close={() => setShowPayment(false)} onSuccess={() => {setShowPayment(false); alert('Payment successful!')}} />}
    </>
  )
}
