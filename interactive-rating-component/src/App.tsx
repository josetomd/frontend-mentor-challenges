
import './App.css'
import Survey from './components/Survey'
import Feedback from './components/Feedback'
import { useState } from 'react'

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false) 
  const [rating, setRating] = useState<number>(0)
  
  return (
    <div className='min-h-screen bg-gray-950 flex justify-center items-center'>
      <div className='max-w-[350px]'>
        {!isSubmitted ? <Survey onSubmit={(rating) => {
          setIsSubmitted(!isSubmitted)
          setRating(rating)
        }}/> : <Feedback rating={rating} />}
      </div>
    </div>
  )
}

export default App
