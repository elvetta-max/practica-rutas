import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Login } from './components/Login'
import { Navbar } from './components/Navbar'
import { Dashboard } from './components/Dashboard'
import { UserProvider } from './components/UserProvider'
import { Home } from './components/Home'
import { RequireAuth } from './components/RequireAuth'
import { RequireAdmin } from './components/RequireAdmin'
 
function App() {

  return (
    <UserProvider>
      <Navbar />
      <Routes>
        <Route path='/' element={<RequireAuth><Home /></RequireAuth>} />
        <Route path='login' element={<Login />} />
        <Route path='dashboard' element={<RequireAdmin><Dashboard /></RequireAdmin>} />
       </Routes>
    </UserProvider>
  )
}

export default App