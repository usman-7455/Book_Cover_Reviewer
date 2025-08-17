import { RouterProvider } from 'react-router-dom'
import { AppProvider } from './Context/AppContext'
import router from './routes'
import './App.css'


function App() {
  return (
    <AppProvider>

      <RouterProvider router={router} />
    
    </AppProvider>
  )
}

export default App
