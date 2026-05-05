import axios from "axios";
import { create } from "zustand";
const useProductStore=create((set)=>({
    products:[],
    isLoading:false,
    error:null,


    fetchProducts:async()=>{
        set({isLoading:true,error:null})
        try{
            const response=await axios.get("https://jsonplaceholder.typicode.com/posts")
            const data=response.data
            console.log("Yhei data he :- ",data)
            set({products:data,isLoading:false})

        }
        catch(err){
            set({error:err.message,isLoading:false})

        }
    },
    deleteProduct:(id)=>set((state)=>({
        products:state.products.filter((prod)=>prod.id!==id)
    }))


}))

export default useProductStore;