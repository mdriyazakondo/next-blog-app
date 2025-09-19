import { blog_data } from '@/Assets/assets'
import React, { useState } from 'react'
import BlogItem from './BlogItem'

const BlogList = () => {
  const [menu,setMenu]=useState('All')
  return (
    <div>
      <div className='flex justify-center gap-6 my-10 '>

        <button onClick={()=>setMenu("All")} className={menu==="All" ? `bg-black text-white py-1 px-4 rounded-sm cursor-pointer`:"cursor-pointer"}>All</button>

        <button onClick={()=>setMenu("Techonology")} className={menu==="Techonology" ? `bg-black text-white py-1 px-4 rounded-sm cursor-pointer`:"cursor-pointer"}>Techonology</button>

        <button onClick={()=>setMenu("Startup")} className={menu==="Startup" ? `bg-black text-white py-1 px-4 rounded-sm cursor-pointer`:"cursor-pointer"}>Startup</button>

        <button onClick={()=>setMenu("LifeStyle")} className={menu==="LifeStyle" ? `bg-black text-white py-1 px-4 rounded-sm cursor-pointer`:"cursor-pointer"}>LifeStyle</button>
      </div>
      <div className='flex flex-wrap justify-around gap-1 gap-y-10 mb-16 xl:mx-24'>
       {
           blog_data.map((item,index)=>(<BlogItem key={index}  title={item.title} description={item.description} category={item.category} image={item.image}/>))
       }
      </div>
    </div>
  )
}

export default BlogList
