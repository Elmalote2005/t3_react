import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import { AuthProvider } from './context/AuthContext'
import { IceCreamProvider } from './context/IceCreamContext'
import Landing from './shared/components/landing'

function App() {
  return (
    <AuthProvider>
      <IceCreamProvider>
        <Landing />
      </IceCreamProvider>
    </AuthProvider>
  )
}

export default App
