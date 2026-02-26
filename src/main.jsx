import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Profile from "./pages/Profile"
import Menu from "./pages/Menu"
import Start from './pages/starts/Start'
import Start1 from './pages/starts/Start1'
import Start2 from './pages/starts/Start2'
import Start3 from './pages/starts/Start3'
import Start4 from './pages/starts/Start4'
import Start5 from './pages/starts/Start5'
import Gamerule6 from './pages/gamerules/Gamerule6'
import Gamerule5 from './pages/gamerules/Gamerule5'
import Gamerule4 from './pages/gamerules/Gamerule4'
import Gamerule3 from './pages/gamerules/Gamerule3'
import Gamerule2 from './pages/gamerules/Gamerule2'
import Gamerule1 from './pages/gamerules/Gamerule1'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='profile' element={<Profile/>}/>
        <Route path='menu' element={<Menu/>}/>
        <Route path='start' element={<Start/>}/>
        <Route path='start1' element={<Start1/>}/>
        <Route path='start2' element={<Start2/>}/>
        <Route path='start3' element={<Start3/>}/>
        <Route path='start4' element={<Start4/>}/>
        <Route path='start5' element={<Start5/>}/>
        <Route path='gamerule1' element={<Gamerule1/>}/>
        <Route path='gamerule2' element={<Gamerule2/>}/>
        <Route path='gamerule3' element={<Gamerule3/>}/>
        <Route path='gamerule4' element={<Gamerule4/>}/>
        <Route path='gamerule5' element={<Gamerule5/>}/>
        <Route path='gamerule6' element={<Gamerule6/>}/>
      </Routes>
    </BrowserRouter>

  </StrictMode>,
)
