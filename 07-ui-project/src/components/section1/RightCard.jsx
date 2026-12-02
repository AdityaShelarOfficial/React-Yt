import React from 'react'
import { ArrowRight } from 'lucide-react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full shrink-0 overflow-hidden relative w-80 rounded-4xl p-2'>
      <img className='h-full w-full object-cover rounded-4xl' src={props.img} alt="" />
      <RightCardContent tag={props.tag}/>
    </div>
  )
}

export default RightCard
