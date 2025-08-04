import React from 'react'
import Nav from './components/Nav/Nav'
import Home from './components/Home/Home'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Project from './components/Project/Project'

const App = () => {
  return (
    <div>
      <Nav />
      <Home />
      <About />
      <Project />
      <Contact />
    </div>
  )
}

export default App