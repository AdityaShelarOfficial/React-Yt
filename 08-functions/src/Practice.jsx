import React from 'react'

const Practice = () => {
  return (
    <div>
        <input type="text" placeholder='Enter the name' onChange={function(elem){
            console.log(elem.target.value);
        }} />
    </div>
  )
}

export default Practice
