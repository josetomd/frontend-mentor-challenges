import ResultSection from './components/ResultSection'
import './App.css'
import SummarySection from './components/SummarySection'

function App() {

  return (
    <div className='sm:min-h-screen sm:flex sm:items-center bg-white'>
      <main className='grid grid-cols-1 sm:grid-cols-2 max-w-[600px] mx-auto'>
        <ResultSection />
        <SummarySection />
      </main>
    </div>
  )
}

export default App
