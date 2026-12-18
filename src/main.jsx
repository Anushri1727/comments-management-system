import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider} from "react-router-dom"
import router from "./app/router.jsx"
import { QueryClientProvider } from '@tanstack/react-query'
import queryClient from './lib/queryClient.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}>
        <App/>
      </RouterProvider>
    </QueryClientProvider>
  </StrictMode>,
)
