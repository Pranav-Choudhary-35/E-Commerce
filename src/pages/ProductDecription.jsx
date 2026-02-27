import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ProductDataContext } from '../context/ProductContext'

const ProductDecription = () => {
    
    const ProductDataa=useContext(ProductDataContext);
const {id}=useParams()

let selectProduct="";

if(ProductDataa.length>0){
    selectProduct=ProductDataa.find((elem)=>elem.id==id);
}

  return (
    <div className='specificproduct'>
        <div className='specificproductstyle'>
            <img src={selectProduct.image} alr=" "  />
            <h2>{selectProduct.title}</h2>
        </div>
    </div>
  )
}

export default ProductDecription