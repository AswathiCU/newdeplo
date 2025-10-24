import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import Signup from './components/Signup'
import Main from './components/Main'
import Blog from './components/Blog'
import AddBlog from './components/AddBlog'
import PrivatRoutes from './components/PrivatRoutes'

function App() {
  

  return (
    <>
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/s' element={<Signup/>}/>
     <Route element={<PrivatRoutes/>}>
      <Route path='/b' element={<Main child={<Blog/>}/>}/>
      <Route path='/a' element={<Main child={<AddBlog/>}/>}/>
      </Route>
     </Routes>
    </>
  )
}

export default App
