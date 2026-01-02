import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ArticleGrid from './components/ArticleGrid'
import Process from './components/Process'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <Hero />
      <ArticleGrid />
      <Process />
      <Footer />
    </div>
  )
}

export default App
