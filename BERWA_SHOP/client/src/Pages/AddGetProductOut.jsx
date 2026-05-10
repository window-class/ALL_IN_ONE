import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link, useParams } from 'react-router';
function AddGetProductOut(){
  const {id} = useParams();

//Codes of Getting ProductIn data    
 const [ProductOuts, setProductOuts]=useState([]);
 useEffect(()=>{
    const fetchData = async()=>{
        try {
          const res = await axios.get("http://localhost:8080/api/getAllProductOut", ProductOuts)
                setProductOuts(res.data);  
        } catch (error) {
            console.log("Error fetching product_out data", error);
        }
    }
    fetchData();
 }, []);

 const deleteProductOut = async(id)=>{
    try {
    await  axios.delete(`http://localhost:8080/api/deleteProductOut/${id}`)
           .then((res)=>{
           setProductOuts((prevProductOut)=>prevProductOut.filter((productout)=>productout._id !==id))
              console.log("Product deleted well:", res);
           })  
    } catch (error) {
        console.log("Error deleting ProductOut", error)
    }
 }
 //Codes for Getting Product[ProductCode] for better FK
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
 //Code of Insert Data
 const [productOut, setProductOut] = useState({
         ProductCode: '',
         Date: '',
         Quantity: '',
         UniquePrice:'',
 });
 const inputHandler=async(e)=>{
    const {name, value}=e.target;
    setProductOut({...productOut,[name]: value});
 }
 const submit =async(e)=>{
        e.preventDefault();
    try {
     const res=await axios.post("http://localhost:8080/api/createProductOut", productOut)
     console.log("Product have been Entered well:", res); 
     setProductOut({
         ProductCode:'',
         Date: '',
         Quantity: '',
         UniquePrice:'',
     });
     window.location.reload();   
    } catch (error) {
         console.log("Error entry:", error);
    }    
 }

    return(
        <div className="flex items-center gap-2 justify-center bg-slate-700 min-h-screen">
           {/*Insert Product Panel*/}
           <div className="w-4lg ml-2 p-4 bg-gray-50 backdrop-blur border border-slate-500 rounded-lg">
          <form onSubmit={submit} className="w-full p-2">
          <h1 className="ml-4 text-2xl font-bold text-slate-800">Add to Product_Out Lists</h1>
          <div>
            <label className="block text-slate-800 font-medium mt-2">ProductCode[FK]</label>
            <select
                   name="ProductCode"
                   value={productOut.ProductCode}
                   onChange={inputHandler}
                   autoComplete="off"
                   className="w-full mt-2 p-2 outline-1 outline-slate-500 text-black focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                   required>
                <option value="">Select product</option>
                {Products.map((product) =>(
                    <option key={product._id}
                            value={product._id} className="text-black">{product.ProductCode}</option>
                ))}   
            </select>       
          </div>  
          <div>
            <label className="block text-slate-800 font-medium mt-2">Date of Entry</label>
            <input type="datetime-local"
                   id="Date"
                   name="Date"
                   onChange={inputHandler}
                   autoComplete="off"
                   className="w-full mt-2 p-2 outline-1 outline-slate-500 text-black focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                   required />                   
          </div> 
          <div>
            <label className="block text-slate-800 font-medium mt-2">Quantity</label>
            <input type="number"
                   id="Quantity"
                   name="Quantity"
                   onChange={inputHandler}
                   autoComplete="off"
                   className="w-full mt-2 p-2 outline-1 outline-slate-500 text-black focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                   required />                   
          </div>
           <div className="block text-slate-800 font-medium mt-2">
            <label>Unique_Price</label>
            <input type="number"
                   id="UniquePrice"
                   name="UniquePrice"
                   onChange={inputHandler}
                   autoComplete="off"
                   className="w-full mt-2 p-2 outline-1 outline-slate-500 text-black focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                   required />                   
          </div>
          <button type="submit" className="mt-2 p-2 text-center w-full text-white font-bold cursor-pointer bg-blue-500 hover:bg-blue-700 rounded">Admit</button>                               
          </form>
        </div> 
         {/*View List of Product Out*/}
        <div className="p-4 w-3xl mr-2 bg-gray-50 backdrop-blur border border-slate-800 rounded-2xl">
        <h1 className="text-2xl font-bold text-slate-50 text-center">Product - Out<small>(s)</small> List:...</h1>
         <table className="w-full p-4">
            <thead>
                <th className="p-2 text-center text-slate-800">N<sup>o</sup></th>
                <th className="p-2 text-slate-800">Product Codes..</th>
                <th className="p-2 text-slate-800">Date</th>
                <th className="p-2 text-slate-800">Quantity</th>
                <th className="p-2 text-slate-800">UniquePrice</th>
                <th className="p-2 text-slate-800">Tot</th>
                <th colSpan={2} className="p-2 text-slate-800">Action</th>
            </thead>
            <tbody>
                {ProductOuts.map((productout, index)=>(
                    <tr key={productout._id}  className="border-b border-gray-500 hover:border-blue-400 hover:bg-gray-200">
                      <td className="p-2 text-center font-bold text-slate-700 space-x-2">{index +1}</td>
                      <td className="p-2 text-sm font-thick text-green-700">{productout.ProductCode}</td>
                      <td className="p-2 text-sm font-thick text-blue-700">{productout.Date}</td>
                      <td className="p-2 text-sm text-slate-800 font-medium text-center">{productout.Quantity}</td>
                      <td className="p-2 text-md text-slate-800 font-medium">{productout.UniquePrice} Frw</td>
                      <td className="p-2 text-md text-slate-800 font-medium">{productout.UniquePrice * productout.Quantity}.00 Frw</td>
                      <td className="p-1 font-medium text-red-500 hover:text-red-700">
                      <button onClick={()=>{if(window.confirm(`Are you ready to delete ${productout.ProductCode}`)) 
                        deleteProductOut(productout._id)}}
                        className="cursor-pointer">Delete</button>
                        </td>
                      <td className="p-1 font-medium text-blue-500 hover:text-blue-700 cursor-pointer">
                       <Link to={`/AltProductOut/${productout._id}`}>Edit</Link>
                        </td>
                    </tr>
                ))}
            </tbody>
         </table>
         </div> 
        </div>
    )
}
export default AddGetProductOut;