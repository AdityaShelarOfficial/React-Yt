import React from 'react'

const App = () => {

  const submitHandle = (e)=>{
    e.preventDefault()
    console.log("Form has Submited");
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandle(e)
      }}>
        <input type="text" placeholder='Enter the name' />
       
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
