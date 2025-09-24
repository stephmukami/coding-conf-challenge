import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './globals.css'
import Home from './components/Home'
import { BrowserRouter as Router, Route,Routes } from 'react-router-dom';
import Confirmation from './components/Confirmation'


function App() {


  return (
    <Router>

 <Routes>
      <Route path="/"
        element={
          <Home />
        }
      />

      <Route path="/confirm"
        element={
          <Confirmation />
        }
      />
</Routes>
    </Router>
 




  )
}

export default App
