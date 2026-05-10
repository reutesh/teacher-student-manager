import './App.css'
import Dashbord from './Dashbord'
import Login from './login'
import { AuthProvider, useAuth } from './AuthContext'


function AppContent() {
  const { teacher } = useAuth()
  return teacher ? <Dashbord /> : <Login />
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
