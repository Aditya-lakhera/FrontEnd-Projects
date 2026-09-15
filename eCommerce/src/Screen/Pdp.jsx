import React from 'react'
import Navbar from '../Components/Navbar'
import PdpComponent from '../Components/PdpComponent'
import { useParams } from 'react-router-dom'

const Pdp = () => {
  const { productId } = useParams();
// console.log("Product ID from URL:", productId);
  return (
    <>
      <Navbar />
      <PdpComponent id={productId} />
      
    </>
  )
}

export default Pdp
