import { useState } from 'react'
import {Routes,Route} from 'react-router-dom'
import './index.css'
import Product from './pages/Product'
import Home from './pages/Home'
import ProductDecription from './pages/ProductDecription'

function App() {
  return (
    <div className='main'>
<Routes>
  <Route path='/' element={<Home/>}></Route>
  <Route path='/products' element={<Product/>}></Route>
    <Route path='/products/:id' element={<ProductDecription/>}></Route>
</Routes>
    </div>
  )
}

export default App
