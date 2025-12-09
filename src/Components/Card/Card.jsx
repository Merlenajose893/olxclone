import React from 'react'
import { Link } from 'react-router-dom'
import Favourite from '../../assets/favorite.svg'

const Card = ({item}) => {
  return (
    <div className='p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen'>
      <h1 style={{ color: '#002f34' }} className="text-2xl">
        Fresh Recommendations
      </h1>
      <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5'>
        
        {item.map((i)=>(
          <Link to={'/details'} state={{item:i}} key={i.id} style={{borderWidth:'1px',borderColor:'lightgray'}}>
<div key={i.id} style={{borderWidth: '1px', borderColor: 'lightgray'}} className='relative w-full h-72 rounded-md border-solid bg-gray-50 overflow-hidden cursor-pointer'>

    <div>
        <img src={i.imageUrl} alt="" />
    </div>
    <div className='details p-1 pl-4 pr-4'>
        <h1 style={{color:"#002f34"}} className='font-bold text-xl'>{i.price}</h1>
        <p className='text-sm pt-2'>{i.category}</p>
        <p className='pt-2'>{i.title}</p>
        <div className='absolute flex justify-center items-center p-2 bg-white rounded-full top-3 right-3'>
          <img className='w-5' src={Favourite} alt="" />
        </div>
    </div>

</div>
          </Link>

        ))}
      </div>
    </div>
  )
}

export default Card
