import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link } from "react-router";

function AddGetProduct(){
    const products={
        ProductCode:'',
        ProductName:''
    };
    const [product, setProduct]=useState(products);

const inputHandler = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
};
    const submitForm=async(e)=>{
        e.preventDefault();
    try {
            const response=await axios.post("http://localhost:8080/api/createProduct", product)
            console.log("Product added to List", response.data);
            window.location.reload();
        }
        catch(error){
            console.log("Error adding Products:", error);
        }
    }
    
 //Get and Delete Handlers
     const [Products, setProducts]=useState([]);
 useEffect(()=>{

    const fetchData=async()=>{
          try {
            const res=await axios.get("http://localhost:8080/api/getProducts", Products)
            setProducts(res.data);
          } catch (error) {
            console.log("Error fetching Product Lists", error);
          }
    }
    fetchData();
 },[]);
      
 const deleteData = async(id)=>{
    try {
      await axios.delete(`http://localhost:8080/api/deleteProduct/${id}`)
                 .then((res)=>{
                setProducts((prevProduct)=>prevProduct.filter((product)=>product._id !==id))
                console.log("Product deleted", res);
                 })  
    } catch (error) {
        console.log("failed to delete product", error);
    }
 }
    return(
        <div className="flex items-center gap-2 justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 min-h-screen">
           {/*Insert Product Panel*/}
           <div className="w-1/2 ml-2 p-4 bg-slate-300 backdrop-blur border border-slate-100 rounded-2xl">
            
            <form onSubmit={submitForm} className="m-2 p-2 w-full border border-yellow-200 rounded-lg shadow-md">
            <h1 className="ml-4 text-2xl font-bold text-slate-900">Add Product</h1>   
                <div>
                    <label className="block text-slate-300 font-medium mt-2">Product Code</label>
                    <input type="text"
                           name="ProductCode"
                           id="ProductCode"
                           onChange={inputHandler}
                           autoComplete="off"
                           placeholder="Product C..."
                           required
                           className="w-full mt-2 p-2 outline-1 font-bold outline-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                            /> 
                </div>
                <div>    
                    <label className="block text-slate-300 font-medium mt-2">Product Name</label>
                    <input type="text"
                           name="ProductName"
                           id="ProductName"
                           onChange={inputHandler}
                           autoComplete="off"
                           placeholder="Product Nam..."
                           required
                           className="w-full mt-2 p-2 outline-1 outline-slate-500 text-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded" 
                            />                    
                </div>
                <button type="submit" className="mt-2 p-2 text-center w-full text-slate-300 font-bold cursor-pointer bg-green-600 hover:bg-green-700 rounded">
                    Add Product
                    </button>
            </form>
            </div>

           {/*Product List Panel*/}
           <div className="p-4 w-1/2 mr-2 bg-slate-300 backdrop-blur border border-slate-100 rounded-2xl">
                <h1 className="text-2xl font-bold text-slate-800 text-center">Products List:...</h1>
            <table className="w-full p-4">
                <thead>
                <tr>
                    <th className="p-2 text-center text-slate-300">Pro.No</th>
                    <th className="p-2 text-slate-300">Product Codes</th>
                    <th className="p-2 text-slate-300">Product Names</th>
                    <th colSpan={2} className="p-2 text-slate-300">Action</th>
                </tr>
                </thead>
                <tbody>
                   {Products.map((product, index)=>(
                  <tr key={product._id} className="border-b border-gray-50 hover:border-blue-400 hover:bg-slate-100">
                    <td className="p-2 text-center text-slate-900 space-x-2">{index +1}</td>
                    <td className="p-2 text-slate-900 space-x-2">{product.ProductCode}</td>
                    <td className="p-2 text-slate-900 space-x-2">{product.ProductName}</td>
                    <td className="px-4 py-2 text-center text-red-500 hover:text-red-700 space-x-2 font-bold">
                    <button onClick={()=>{if(window.confirm(`Are you sure you want to delete this product ${product.ProductName}?`)) deleteData(product._id)}} className="cursor-pointer">delete</button>
                    </td>
                    <td className="px-4 py-2 text-blue-500 hover:text-blue-700 text-center font-bold">
                    <Link to={`/AltProduct/`+product._id}>
                    update
                    </Link>
                    </td>
                  </tr>  
                   ))} 
                </tbody>
            </table>
            </div>
        </div>
    )
}
export default AddGetProduct;

