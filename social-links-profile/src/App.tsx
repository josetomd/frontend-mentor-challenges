import { useState } from 'react'
import ProfileCard from './components/ProfileCard'
import Option from './components/Option'

function App() {

  return (
    <main className="min-h-dvh w-full grid grid-cols-1 place-content-center gap-5 px-5 py-7 bg-grey-800 text-white">
      <ProfileCard />
      <Option name='GitHub'/>
      <Option name='Frontend Mentor'/>
      <Option name='LinkedIn'/>
      <Option name='Instagram'/>

    </main>
  )
}

export default App
