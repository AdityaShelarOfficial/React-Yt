import React from 'react'
import { ArrowRight } from 'lucide-react'

const RightCardContent = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between '>
            <h2 className='bg-white rounded-full h-13 w-13 flex justify-center items-center text-xl font-semibold '>1</h2>
            <div>
                <p className='text-lg leading-normal text-white m-2'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae, nobis!</p>
                <div className='flex justify-between'>
                    <button className='bg-blue-600 text-white font-medium px-8 py-3 rounded-full '>{props.tag}</button>
                    <button className='bg-blue-600 text-white font-medium px-4 py-3 rounded-full '> <ArrowRight /></button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
