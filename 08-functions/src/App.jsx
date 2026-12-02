import React from 'react'

const App = () => {
  function btnClicked(){
    console.log("Button Was Clicked");
  }

  return (
    <div>
        <h2>Hello Sarthak</h2>
        <button onClick={btnClicked}>Change user</button>
    </div>
  )
}

export default App
