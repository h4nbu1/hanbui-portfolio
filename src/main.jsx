import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter-tight'
import './styles.css'
import App from './App.jsx'

// a reload starts from the top: no restored scroll position, so the opening and every reveal play in order
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.scrollTo(0, 0)

createRoot(document.getElementById('root')).render(<App />)
