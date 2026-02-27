import React, { useContext } from 'react'
import {ProductDataContext} from '../context/ProductContext'
import { Link } from 'react-router-dom';



const Product = () => {
    const productData=useContext(ProductDataContext)
 
    let renderData=''

if(productData.length>0){
    renderData=productData.map((element,idx)=>{
return <Link  className='product' key={idx} to={`/products/${element.id}`}>
<div>
    <img src={element.image} alt=''/>
    <h2>{element.title}</h2>
</div>
</Link>
})
}


    return (
    <div>
{renderData}
    </div>
  )}

export default Product