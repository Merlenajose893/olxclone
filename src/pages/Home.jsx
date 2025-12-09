import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar/Navbar'
import Login from '../Components/Modals/Login';
import Sell from '../Components/Modals/Sell';
import Card from '../Components/Card/Card';
import { itemContext, ItemContextProvider } from '../Components/Context/Item';
import { fetchFromFireStore } from '../Components/Firebase/Firebase';
import { useContext } from 'react';


const Home = () => {
  const [openModal,setModal]=useState(false);
  const [openSellModal,setsellModal]=useState(false);
  const toggleModal=()=>{
    setModal(!openModal);
  }
  const toggleModalSell=()=>{
    setsellModal(!openSellModal)
  }
  const context=itemContext();//context value
  useEffect(()=>{
const getItems=async (params) => {
  const datas=await fetchFromFireStore();
  context.setItem(datas);
}

getItems();

  },[])
  useEffect(()=>{
    console.log(context.item);
    
  },[context.item])
  return (
    <div>
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
      <Login toggleModal={toggleModal} status={openModal}/>
      <Sell setItem={context.setItem}toggleModalSell={toggleModalSell} status={openSellModal}/>
      <Card item={context.item||[]} />
    </div> 
  )
}

export default Home
