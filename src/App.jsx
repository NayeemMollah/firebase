
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Rootlayouts from './components/layout/Rootlayouts'
import Home from './components/pages/Home'
import Signup from './components/pages/Signup'
import Login from './components/pages/Login'
import Error from './components/pages/Error'
import ToDo from './components/pages/ToDo'

function App() {


  return (
    <>

      <Routes>
        <Route path="/" element={<Rootlayouts />}>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/toDo" element={<ToDo />} />
          <Route path="*" element={<Error />}/>

        </Route>
      </Routes>
    </>
  )
}

export default App
