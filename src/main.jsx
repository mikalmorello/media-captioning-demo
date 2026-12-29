import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/karla/400.css'
import '@fontsource/karla/700.css'
import '@fontsource/montserrat/500.css'
import '@fontsource/montserrat/600.css'
import './styles/main.scss'
import App from './App'

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
