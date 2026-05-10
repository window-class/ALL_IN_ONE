import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useNavigate, useParams } from "react-router";

function AltProduct(){
    const products={
        ProductCode:'',
        ProductName:'',
    };
    const [product, setProduct]=useState(products);
    const {id} = useParams();
    const navigate = useNavigate();

const inputHandler = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setProduct({ ...product, [name]: value });
};

useEffect(()=>{
    axios.get(`http://localhost:8080/api/getProductById/${id}`)
         .then((response)=>{
            setProduct(response.data);
         })
         .catch((error)=>{
            console.log("Error retrieving product", error);
         })
}, [id]);

    const submitForm=async(e)=>{
        e.preventDefault();
    try {
            const res=await axios.put(`http://localhost:8080/api/updateProduct/${id}`, product)
            alert("Product edited", res.data);
            navigate('/AddGetProduct');
        }
        catch(error){
            console.log("Error editing Products:", error);
        }
    }
    return(
        <div className="flex gap-2 min-h-screen bg-gray-500 items-center justify-center">
           <div className="p-4 w-1/2 ml-2 bg-gray-50 shadow-lg rounded-lg">
            <h1 className="ml-2 font-bold text-2xl">Edit Product</h1>
            <form onSubmit={submitForm} className="m-2 p-2 w-full border border-blue-200 rounded-lg shadow-md">
                <div>
                    <label className="block font-medium text-gray-800">Product Code</label>
                    <input type="text"
                           name="ProductCode"
                           id="ProductCode"
                           value={product.ProductCode}
                           onChange={inputHandler}
                           autoComplete="off"
                           placeholder="Product C..."
                           required
                           className="mt-2 p-2 outline-1 outline-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                            /> 
                </div>
                <div>    
                    <label className="block font-medium text-gray-800">Product Name</label>
                    <input type="text"
                           name="ProductName"
                           id="ProductName"
                           value={product.ProductName}
                           onChange={inputHandler}
                           autoComplete="off"
                           placeholder="Product Nam..."
                           required
                           className="mt-2 p-2 outline-1 outline-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-blue-300 rounded" 
                            />                    
                </div>
                <button type="submit" className="mt-2 p-2 w-full font-medium text-white bg-blue-500 text-center rounded hover:bg-blue-700">
                    Edit
                    </button>
            </form>
            </div>
            </div>
    ) 
  }        
export default AltProduct;             