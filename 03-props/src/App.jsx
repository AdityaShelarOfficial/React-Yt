import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Penguin' age={21} img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIrDTMm0LS-8_qTmdCniGp83hK8HtvbqRuWsNXMT2pFg&s=10'/>
      <Card user='Lion' age={14} img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSggekUgFYa0fe_osOoUL0PogVk7o4TRKdUbuzxgfuPtA&s=10' />
    </div>
  )
}

export default App