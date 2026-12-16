import Navbar from "./components/Navbar"
import { products } from "./data/products"

import ProductCard from "./components/ProductCard"


function App() {

  return (
  <>
<Navbar/>
<div className="container mt-4" style={{maxWidth:"300px"}}>
  <ProductCard product={products[5]}/>
</div>
  </>
  )
}

export default App
