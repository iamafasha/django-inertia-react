import 'vite/modulepreload-polyfill'; // required for vite entrypoints
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'



createRoot(document.getElementById('root')).render(
    <App />
)
