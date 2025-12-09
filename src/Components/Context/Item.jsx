import { collection, getDocs } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { firestore } from "../Firebase/Firebase";

const Context=createContext(null);

export const itemContext=()=>useContext(Context)

export const ItemContextProvider=({children})=>{
    const [item,setItem]=useState(null);
    useEffect(()=>{
        const fetchItemfromFireStore=async () => {
            try {
                const productCollection=collection(firestore,'products');
                const productSnapshot=await getDocs(productCollection);
                const productList=productSnapshot.docs.map(d=>({
                        id:d.id,
                        ...d.data()
                }))
                setItem(productList)
            } catch (error) {
                console.log("Error",error);
                alert("Error getting the items")
                
            }
        }
        fetchItemfromFireStore();
    },[])

    return(
        <>
        <Context.Provider value={{item,setItem}}>

{children}
        </Context.Provider>
        
        </>
    )
}