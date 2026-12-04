import React, { useState } from 'react'


const App = () => {
    let [count , setCount]=useState(0);
    function incCount(){
        setCount(count+1);
    }
    function decCount(){
        setCount(count-1);
    }
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={incCount}>Increase Count</button>
        <button onClick={decCount}>Decrease Count</button>
    </div>
  )
}

export default App
