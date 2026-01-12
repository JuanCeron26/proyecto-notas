import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import FormCreatePage from './pages/FormCreatePage.jsx'
import { Toaster } from 'react-hot-toast'
import './App.css'

function App() {

  // Al haber un fetch cambia los datos de la UI, al registrar esos cambios
  // se renderiza y hace el mismo proceso hasta volverse un ciclo

  /*
  useEffect(() => {
    getNotas()
  }, []) // [] -> para que se ejecute solo una vez, cuando se carga el compon.
        // [notas] -> se ejecute cuando "notas" presente un cambio de Estado.
  */
  return (
    <>
      <Toaster position='top-center' reverseOrder={false}/>

      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/create-note' element={<FormCreatePage />} />
        </Routes>
      </BrowserRouter>
    </>
  )

}

export default App
