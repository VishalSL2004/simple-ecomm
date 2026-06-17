import React from 'react'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'

const Home = () => {

  const products = [
    {
      id:1,
      title: "Laptop",
      price: 650,
      image: "https://via.placeholder.com/200"
    },
    {
      id:2,
      title: "Mobile",
      price: 6500,
      image: "https://via.placeholder.com/200"
    },
    {
      id:1,
      title: "Laptop",
      price: 650,
      image: "https://via.placeholder.com/200"
    },
    {
      id:2,
      title: "Mobile",
      price: 6500,
      image: "https://via.placeholder.com/200"
    }
  ]
  return (
    <>
    <Navbar />
    <SearchBar />
    <CategoryFilter />

    <div className='container mt-4'>
      <div className='row'>
        {products.map((product, index)=>(
          <ProductCard 
          key={index}
          image={product.image}
          title={product.title}
          price={product.price}
          />
        ))}
      </div>
    </div>
    <Footer />
    </>
  )
}

export default Home