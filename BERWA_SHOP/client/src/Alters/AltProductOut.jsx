import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useNavigate, useParams } from "react-router";

function AltProductOut(){
    const productOuts={
        ProductCode:'',
        Date:'',
        Quantity: '',
        UniquePrice:'',
    };
    const [productOut, setProductOut]=useState(productOuts);
    const {id} = useParams();
    const navigate = useNavigate();

const inputHandler = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setProductOut({ ...productOut, [name]: value });
};

useEffect(()=>{
    axios.get(`http://localhost:8080/api/getProductOutById/${id}`)
         .then((response)=>{
            setProductOut(response.data);
         })
         .catch((error)=>{
            console.log("Error retrieving product", error);
         })
}, [id]);
 //Codes for Getting Product[ProductCode] for better FK
const [Products, setProducts]=useState([]);
 useEffect(()=>{

    const fetchData=async()=>{
          try {
            const res=await axios.get("http://localhost:8080/api/getProducts")
            setProducts(res.data);
          } catch (error) {
            console.log("Error fetching Product Lists", error);
          }
    }
    fetchData();
 },[]);

    const submitForm=async(e)=>{
        e.preventDefault();
    try {
            const res=await axios.put(`http://localhost:8080/api/updateProductOut/${id}`, productOut)
            alert("ProductOut edited", res.data);
            navigate('/AddGetProductOut');
        }
        catch(error){
            console.log("Error editing Products:", error);
        }
    }
    return(
        <div className="flex gap-2 min-h-screen bg-gray-500 items-center justify-center">
           <div className="p-4 w-1/2 ml-2 bg-gray-50 shadow-lg rounded-lg">
            <h1 className="ml-2 font-bold text-2xl">Edit ProductOuts</h1>
            <form onSubmit={submitForm} className="m-2 p-2 w-full border border-blue-200 rounded-lg shadow-md">
          <div>
            <label className="block text-gray-700 mt-2 font-medium">ProductCode[FK]</label>
            <select
                   name="ProductCode"
                   value={productOut.ProductCode}
                   onChange={inputHandler}
                   autoComplete="off"
                   className="mt-2 p-2 outline-1 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                   required>
                <option value="">Select product</option>
                {Products.map((product) =>(
                    <option key={product._id}
                            value={product._id}>{product.ProductCode}</option>
                ))}   
            </select>       
          </div>
                <div>    
                    <label className="block font-medium text-gray-800">Date</label>
                    <input type="date"
                           name="Date"
                           id="Date"
                           value={productOut.Date}
                           onChange={inputHandler}
                           autoComplete="off"
                           required
                           className="mt-2 p-2 outline-1 outline-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-blue-300 rounded" 
                            />                    
                </div>
                <div>    
                    <label className="block font-medium text-gray-800">Quantity</label>
                    <input type="number"
                           name="Quantity"
                           id="Quantity"
                           value={productOut.Quantity}
                           onChange={inputHandler}
                           autoComplete="off"
                           required
                           className="mt-2 p-2 outline-1 outline-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-blue-300 rounded" 
                            />                    
                </div>
                <div>    
                    <label className="block font-medium text-gray-800">Unique_Price</label>
                    <input type="number"
                           name="UniquePrice"
                           id="UniquePrice"
                           value={productOut.UniquePrice}
                           onChange={inputHandler}
                           autoComplete="off"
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
export default AltProductOut;            