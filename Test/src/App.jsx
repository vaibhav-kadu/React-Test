
import 'bootstrap'
import './App.css'
import {Routes,Route, BrowserRouter, Link} from 'react-router-dom'
import Q1 from './L1/Q1'
import Q2 from './L1/Q2'
import Q3 from './L1/Q3'
import Q5 from './L1/Q5'
import Q4 from './L1/Q4'
import Home from './L1/Home'

function App() {

  return (
 
    <BrowserRouter>
      <Routes>
        {/* L1 Test */}
        <Route path='/' element={<Home/>} />
        <Route path='/1' element={<Q1/>} />
        <Route path='/2' element={<Q2/>} />
        <Route path='/3' element={<Q3/>} />
        <Route path='/4' element={<Q4/>} />
        <Route path='/5' element={<Q5/>} />

        {/* L2 Test */}
        
      </Routes>
    </BrowserRouter>
  )
}

export default App
