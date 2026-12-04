import React, { useState } from 'react'

const Practice = () => {
    let [a , setA ]=useState(20); 

    let [user , setUser]=useState("Aditya")
    function changeA(){
        setA(30)
        setUser("Aman")
    }
  return (
    <div>
        <h1>the value of a is={a} the user is {user}</h1>
        <button onClick={changeA} >click</button>
    </div>
  )
}

export default Practice
