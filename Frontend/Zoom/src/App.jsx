// import logo from './logo.svg'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Authenticate from './pages/authenticate'
// import Video from './pages/Video'
import Video from "./pages/Video.jsx";

import { AuthProvider } from './contexts/AuthContext'
// import './App.css'

function App() {
 

  return (
    <>
      <Router>
        <AuthProvider>
        <Routes>
          <Route path='/' element={<Landing/>}/>
           <Route path='/authenticate' element={<Authenticate/>}/>
           <Route path='/:url' element={<Video/>} />
        </Routes>
        </AuthProvider>
      </Router>
    </>
  )
}

export default App


