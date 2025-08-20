import React from 'react'
import Header from './assets/components/Header'
import Menu from './assets/components/Menu'
import Main from './assets/components/Main'

function App() {

  return (
    <div className="flex flex-col">
      <Header />
      <div className="flex flex-row w-full">
        <Menu />
        <Main />
      </div>
    </div>
  )
}

export default App
