import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloProvider } from '@apollo/client/react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { client } from './graphql'
import './index.css'
import { store } from './store'

async function start() {
  // El backend es mock: MSW intercepta REST y GraphQL en el navegador (también en producción).
  // BASE_URL es '/' en local y '/nombre-repo/' en GitHub Pages.
  const base = import.meta.env.BASE_URL
  const { worker } = await import('./mocks/browser')
  await worker.start({
    onUnhandledRequest: 'bypass',
    quiet: true,
    serviceWorker: { url: `${base}mockServiceWorker.js` },
  })

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <ApolloProvider client={client}>
          <BrowserRouter basename={base.replace(/\/$/, '')}>
            <App />
          </BrowserRouter>
        </ApolloProvider>
      </Provider>
    </StrictMode>,
  )
}

start()