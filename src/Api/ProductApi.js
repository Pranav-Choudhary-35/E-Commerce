import axios from "axios";

export const getAllProductData=async ()=>{
     const response= await axios('https://fakestoreapi.com/products');
 return response.data;
    }