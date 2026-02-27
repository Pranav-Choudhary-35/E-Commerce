import React, { createContext,useEffect, useState } from 'react'
import axios from 'axios'
import { getAllProductData } from '../Api/ProductApi';
export const ProductDataContext=createContext();
const ProductContext = (props) => {



const [productData ,setproductData]=useState([]);
const [selectedProduct, setselectedProduct] = useState(null)


const setData=async ()=>{
   const data=await getAllProductData();
   setproductData(data); 
}

    useEffect(()=>{
        setData();
    },[])

  return (
    <div>
<ProductDataContext.Provider value={productData}>
     {props.children}
    </ProductDataContext.Provider>        
       </div>
  )
}

export default ProductContext