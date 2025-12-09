import { Modal, ModalBody } from 'flowbite-react';
import React, { useState } from 'react'
import Input from '../Input/Input';
import { UserAuth } from '../Context/Auth';
import { addDoc, collection } from 'firebase/firestore';
import { fetchFromFireStore, firestore } from '../Firebase/Firebase';
import loading from '../../assets/loading.gif'
import close from '../../assets/close.svg'


const Sell = (props) => {
  const {toggleModalSell,status,setItem}=props;
    const [title,setTitle]=useState('');
    const [category,setCategory]=useState('');
    const [price,setPrice]=useState(0);
    const [description,setDescription]=useState('');
    const [submitting,setSubmittimg]=useState(false)
    const [image,setImage]=useState(null)
    const {user}=UserAuth();
    const handleImageUpload=(e)=>{
      if(e.target.files)
      {
        setImage(e.target.files[0])
      }
    }
    const handleSubmit= async(e)=>{
            e.preventDefault();
            if(!user)
            {
                alert('Please login to continue');
                return;
              }
              setSubmittimg(true)

              const readImageAsurl=(f)=>{
                return new Promise((resolve,reject)=>{
                  const reader=new FileReader();
                  reader.onloadend=()=>{
                    const imgURL=reader.result
                    localStorage.setItem(`image_${f.name}`,imgURL)
                    resolve(imgURL)
                  }
                  reader.onerror=reject;
                  reader.readAsDataURL(f);
                })
              }

              let imageUrl=''
              if(image)
              {
                try {
                  imageUrl=await readImageAsurl(image)
                } catch (error) {
                  console.error(error);
                  alert('failed to read image')
                  return;
                  
                }
              }
            const trimmedTitle=title.trim();
            const trimmedCategory=category.trim();
            
            const trimmedDescription=description.trim();
            if(!trimmedTitle||!trimmedCategory||!trimmedDescription)
            {
              alert("All fields are mandatory required")
              setSubmittimg(false)
              return;
            }
            try {
              await addDoc(collection(firestore,'products'),{
                  title,
                  category,
                  price:Number(price),
                  description,
                  imageUrl,
                  userId:user.uid,
                  userName:user.displayName||'Anonymous',
                  createdAt:new Date().toDateString()
                })
                setImage(null)
const data=await fetchFromFireStore();
                toggleModalSell();
                setItem(data)
            } catch (error) {
              console.error(error);
              alert("faioled ato add the firestore")
              
            }
            finally{
              setSubmittimg(false)
            }

            
            
    }

  return (
    <div>
      <Modal theme={{
        "content":{
            "base":"relative w-full p-4 md:h-auto",
            "inner":"relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700"
        }
      }} onClick={toggleModalSell} show={status} className='bg-black' position={'center'} size="md" popup={true}>

<ModalBody className='bg-white h-96 p-0 rounded-md' onClick={(e)=>e.stopPropagation()}>
  <img  onClick={()=>{
    toggleModalSell();
    setImage(null)
  }}src={close} alt=""  className='w-6 absolute z-10 top-6 right-8 cursor-pointer'/>
    <div className='p-6 pl-8 pr-8 pb-8'>
        <p className='font-bold text-lg mb-3'>Sell Item</p>
        <form onSubmit={handleSubmit}>
            <Input setInput={setTitle} placeHolder='Title'/>
            <Input setInput={setCategory} placeHolder='category'/>
            <Input setInput={setPrice} placeHolder='price'/>

            <Input setInput={setDescription} placeHolder='description'/>
            {image ? (
                <div className='relative h-40 sm:h-60 w-full flex justify-center border-2 border-black border-solid rounded-md overflow-hidden'>
                  <img  className='object-contain'src={URL.createObjectURL(image)} alt="" />
                </div>

            ):(<div className='relative h-40 sm:h-60 w-full border-2 border-black border-solid rounded-md'>
              <input onChange={handleImageUpload} type='file' className='absolute inset-10 h-full w-full opacity-0 cursor-pointer z-30' required></input>
              <div className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex flex-col items-center'>
                <img className='w-12' src={loading} alt="" />
                <p className='text-center text-sm pt-2'>Click to upload images</p>
                <p className='text-center text-sm pt-2'>SVG, PNG, JPG</p>
              </div>
            </div>)}
        {submitting ? (<div className='w-full flex h-14 justify-center pt-4 pb-2'>
<img src={loading} alt="" className='w-32 object-cover'/>

        </div>):(<div className='w-full pt-2'>
            <button className='w-full p-3 rounded-lg text-white' style={{backgroundColor:'#002f34'}}>Sell Item</button>

        </div>)}
        </form>
    </div>
</ModalBody>
      </Modal>
    </div>
  )
}

export default Sell
