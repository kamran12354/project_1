import {create} from "zustand"

export const useProductStore= create ((set)=>({
    products:[],
    setProducts:(products)=> set({products}),
 createProduct: async (newProduct) => {
  if (!newProduct.name || !newProduct.image || !newProduct.price) {
    return { success: false, message: "Please fill in all fields." };
  }

  try {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });

    // ✅ اگر response empty ہو تو gracefully handle کرو
    if (!res.ok) {
      return { success: false, message: "Server error occurred." };
    }

    const text = await res.text(); // response text لو
    if (!text) {
      return { success: false, message: "Empty response from server." };
    }

    const data = JSON.parse(text); // manually parse JSON

    if (!data.success) {
      return { success: false, message: data.message || "Error creating product" };
    }

    set((state) => ({ products: [...state.products, data.data] }));
    return { success: true, message: "Product created successfully!" };

  } catch (error) {
    console.error("Error in createProduct:", error);
    return { success: false, message: "Network or server error." };
  }
},


    fetchProducts:async()=>{
        const res= await fetch("/api/products");
        const data=await res.json();
        set({products:data.data});
    },

    deleteProduct: async(pid)=>{
        const res= await fetch(`/api/products/${pid}`,{
            method: "DELETE",
        });
        const data =await res.json();
        if(!data.success) return{success:false, message:data.message};
        
        set((state)=>({products: state.products.filter((product)=> product._id !==pid)}))
        return {success:true,message:data.message};
    },
  
    updateProduct: async (pid,updatedProduct)=>{
        const res = await fetch(`/api/products/$(pid)`,{
            method:"put" ,
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify(updatedProduct),   
        })

      const data = await res.json();
      if(!data.success) return{success:false,message:data.message};
      set((state)=>({
        producrs:state.products.map((product)=>(product._id === pid ? data.data : product)),
      }))

      return {success:true,message:data.message};

    }

}));