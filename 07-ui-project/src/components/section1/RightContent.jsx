import React from 'react'
import RightCard from './RightCard'


const RightContent = (props ) => {
  return (
    <div className='h-full w-2/3 overflow-x-auto rounded-4xl rounded-4xl flex flex-nowrap gap-10'>
      {props.users.map(function(elem,idx){
        return <RightCard key={idx} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  )
}

export default RightContent
