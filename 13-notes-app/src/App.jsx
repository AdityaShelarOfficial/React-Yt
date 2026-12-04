
import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([]);

  const submitHandle = (e) => {

    e.preventDefault()

    const copyTask = [...task];
    copyTask.push({ title, details })
    setTask(copyTask);
    console.log(copyTask);

    setTitle('');
    setDetails('');
  }

  return (
    <div className='h-screen bg-black text-white lg:flex'>

      <form onSubmit={(e) => {
        submitHandle(e)
      }} className='flex items-start lg:w-1/2 gap-4 flex-col p-10'>

        <h1 className='text-3xl font-bold'>Add Notes</h1>

        <input
          type="text"
          placeholder='Enter the Notes Heading'
          className='px-5 w-full py-2 border-3 rounded outline-none font-medium'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          className='px-5 w-full h-32 py-2 border-3 rounded outline-none font-medium'
          placeholder='Write Details'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        <button
          className='bg-white active:bg-gray-300 w-full text-black px-5 py-2 rounded outline-none font-medium'>
          Add Notes
        </button>

      </form>

      <div className='p-10 lg:w-1/2 bg-gray-900'>

        <h1 className='text-3xl font-bold'>Recent Notes</h1>

        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-full overflow-auto'>

          {task.map(function (elem, idx) {

            return (

              <div key={idx}>

                <div className="h-52 w-40 bg-cover rounded-2xl text-black p-4 bg-[url('https://imgs.search.brave.com/JRUw95Em_-N8i5Ae8yfL6w7b1bRbAJsqMStoVQ_FC7c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcHNk/L3llbGxvdy1zdGlj/a3ktcG9zdC1ub3Rl/LWlzb2xhdGVkLXdo/aXRlLXRyYW5zcGFy/ZW50LXBuZ184MDYz/MjYtMjYxNy5qcGc_/Z2E9R0ExLjEuNTc0/MTQyNDg3LjE3ODU0/MjcwODEmc2VtdD1h/aXNfaHlicmlkJnc9/NzQwJnE9ODA')]">

                  <h3 className='leading-tight text-xl font-bold'>
                    {elem.title}
                  </h3>

                  <p className='mt-2 leading-tight font-medium text-gray-700'>
                    {elem.details}
                  </p>

                </div>

                <button
                  onClick={() => {
                    const copyTask = [...task];
                    copyTask.splice(idx, 1);
                    setTask(copyTask);
                  }}
                  className='w-full cursor-pointer active:scale-90 bg-red-500 py-1 text-xs rounded font-bold text-white'>
                  Delete
                </button>

              </div>

            );
          })}

        </div>
      </div>
    </div>
  )
}

export default App
