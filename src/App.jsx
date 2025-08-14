import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './globals.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='font-display'>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
         <h1 className='text-brand-blue '>Vite + React</h1>
         <p className="">
        Click on the Vite and React logos to learn more
      </p>
      </div>
     
      <div className="card">
       
       
      </div>
      
    </>
  )
}

export default App
