import { BrowserRouter } from 'react-router-dom'
import { Toaster, Toast } from '@chakra-ui/react'
import { AppRouter } from './router/AppRouter'
import toaster from './utils/toaster'

function App() {
  return (
    <BrowserRouter>
      <AppRouter />
      <Toaster toaster={toaster}>
        {(toast) => (
          <Toast.Root key={toast.id} className="bg-bg-secondary text-text-primary">
            <Toast.Indicator />
            <div className="flex flex-col gap-1">
              {toast.title ? <Toast.Title>{toast.title}</Toast.Title> : null}
              {toast.description ? <Toast.Description>{toast.description}</Toast.Description> : null}
            </div>
            <Toast.CloseTrigger />
          </Toast.Root>
        )}
      </Toaster>
    </BrowserRouter>
  )
}

export default App
