import React from 'react'
import RightCard from './RightCard';
import 'remixicon/fonts/remixicon.css'
const  RightContent =(props) => {
    return(
        <div id='right' className='h-full overflow-x-auto rounded-4xl w-2/3 flex flex-nowrap gap-10  p-6  '>
         
           

           {props.users.map(function(elem , idx){
        return  <RightCard  key={idx} img={elem.img}  id={idx} tag={elem.tag} color={elem.color}/>
           })}
        </div>
    )
}
export default RightContent ;