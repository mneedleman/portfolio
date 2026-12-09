import { Route, Routes } from 'react-router'
import { ToastContainer } from "react-toastify"
import Home from './components/pages/Home'
import Header from './components/header/Header'
// About Me is hidden until its content is written (see todos.md)
// import AboutMe from './components/pages/AboutMe'
import Blog from './components/pages/Blog'
import BlogPost from './components/pages/BlogPost'
import Projects from './components/pages/Projects'
import Contact from './components/pages/Contact'
import PageHeader from './components/ui/PageHeader'
import Footer from './components/layout/Footer'

const App = () => {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-16 sm:px-6 md:pt-8 lg:px-10">
        <Routes>
          <Route index element={<Home />} />
          <Route path='/home' element={<Home />} />
          {/* <Route path='/about' element={<AboutMe />} /> */}
          <Route path='/blog' element={<Blog />} />
          <Route path='/blog/:slug' element={<BlogPost />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='*' element={<PageHeader title="404" description="That page doesn't exist." />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer />
    </div>
  )
}

export default App
