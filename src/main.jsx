import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import "@fontsource/amiri";
import "@fontsource/amiri/700.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* dartarkan routing  */}
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
