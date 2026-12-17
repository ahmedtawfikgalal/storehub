import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { products } from "./data/products";

import ProductGrid from "./components/ProductGrid";

function App() {
  return (
    <>
      <Navbar />
      <main className="container mt-4">
       <ProductGrid products={products}/>
      </main>
      <Footer/>
    </>
  );
}

export default App;
