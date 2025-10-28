import React from 'react'
const RightCard =(props) =>{
    return (
 <div className='h-full shrink-0 w-80 overflow-hidden relative  rounded-4xl'>
    <img className='h-full w-full object-cover'  src={props.img} alt=''/>

    <div className='absolute top-0 left-0   h-full w-full   p-8 flex  flex-col justify-between'>
     <h2 className='bg-white text-2xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
     <div> 
     <p className='text-xl  text-shadow-2xs w-[90%] leading-relaxed text-white mt-50 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur omnis tenetur itaque sit.</p>
     </div>
     <div className='flex justify-between'>
        <button  style={{backgroundColor:props.color}} className='text-white px-8 py-2 text-lg rounded-full font-medium '>{props.tag}  </button>
        <button   className='  text-white px-3 py-1 text-lg rounded-full font-medium'> <i className='ri-arrow-right-line'></i></button>
     </div>
    </div>
 </div>
    )
}
export default RightCard 