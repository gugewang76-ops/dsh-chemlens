import React from 'react'
import { createRoot } from 'react-dom/client'
import { App, Boundary } from './app.jsx'
const load = () => JSON.parse(document.getElementById('cl-data').textContent)
createRoot(document.getElementById('root')).render(
  <Boundary>
    <App load={load} online={false} session={{}} />
  </Boundary>,
)
