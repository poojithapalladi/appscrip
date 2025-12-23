import Header from './components/Header';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
 


import product8 from './assets/products/product-8.png'; 
import product18 from './assets/products/product-18.png'; 
import product1 from './assets/products/product-1.png'; 
import product2 from './assets/products/product-2.png'; 
import product13 from './assets/products/product -13.png'; 
import product4 from "./assets/products/product -4.png";
import product7 from './assets/products/product-7.png'; 
import product16 from './assets/products/product-16.png'; 
import product12 from './assets/products/product-12.png'; 

import product3 from "./assets/products/product -3.png";
import product10 from './assets/products/product-10.png'; 
import product15 from './assets/products/product -15.png'; 
import product11 from './assets/products/product -11.png'; 
import product5 from './assets/products/product-5.png'; 
import product6 from './assets/products/product-6.png'; 
import product9 from  './assets/products/product -9.png';
import product17 from './assets/products/product-17.png'; 
 


 import './index.css';

 const products = [
  { id: 8,  description: 'Description for product 8', image: product8 },
  { id: 18, description: 'Description for product 18', image: product18 },
  { id: 1,  description: 'Description for product 1', image: product1 },
  { id: 2,  description: 'Description for product 2', image: product2 },
  { id: 13, description: 'Description for product 13', image: product13 },
  { id: 4, description: 'Description for product 4', image: product4 },
  { id: 7, description: 'Description for product 7', image: product7},
     { id: 3, description: 'Description for product 3', image: product3 },
  { id: 12,  description: 'Description for product 12', image: product12 },
  { id: 10,  description: 'Description for product 10', image: product10 },
  { id: 16,  description: 'Description for product 16', image: product16 },
{ id: 6, description: 'Description for product 6', image: product6 },
      { id: 11, description: 'Description for product 11', image: product11 },
   { id: 5,  description: 'Description for product 5', image: product5 },
  { id: 2,  description: 'Description for product 2', image: product2 },
{ id: 9,  description: 'Description for product 9', image: product9 },
 { id: 17,  description: 'Description for product 17', image: product17 },
{ id: 15,  description: 'Description for product 15', image: product15 },
  ];

 
 function App() {
  return (
    <>
      <Header />

      <section className="hero">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
      </section>
 
      <section className="content">
        <Filters />

        <main className="products">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </main>
      </section>

      <Footer />
    </>
  );
}

export default App;
