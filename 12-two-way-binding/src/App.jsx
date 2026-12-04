import React, { useState } from 'react'

const App = () => {

  const [title ,setTitle]=useState('');

  const handleSubmit= (e) => {
    e.preventDefault();
    console.log("Form has Submited by ",title);
    setTitle('')
  }
  
  return (
    <div>
      <form onSubmit={(e)=>{handleSubmit(e)}}>
        <input type="text" placeholder='Enter the name' value={title} onChange={(e)=>{setTitle(e.target.value)}}/>
        <button>Submit </button>
      </form>
    </div>
  )
}

export default App
