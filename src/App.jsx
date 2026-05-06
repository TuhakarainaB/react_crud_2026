import {BrowserRouter as Router, Route, Routes} from 'react-router'

import NavMenu from './NavMenu'
import ModelDetail from './ModelDetail'
import AdminPanel from './AdminPanel'

function App() {


  return (
   <Router>
    <NavMenu />

    <Routes>
        <Route path="/" element={
          <div>
            <h1>Welcome to the Kenworth Truck Database</h1>
            <p>Use the links to use this application</p>
          </div>
        } />
        <Route path="/model/:id" element={<ModelDetail />} />
        <Route path="/admin" element={<AdminPanel />} />
    </Routes>

   </Router>
  )
}

export default App
