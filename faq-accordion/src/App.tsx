import './App.css'
import Header from './components/Header'
import Body from './components/Body'
import FAQCard from './components/FAQCard'

function App() {

  return (
    <main className='min-h-screen flex flex-col flex-1 justify-center'>
      <Header />
      <Body />
      <FAQCard />
    </main>
  )
}

export default App
