// import React from 'react'
// import FunctionalComponent from "./components/FunctionalComponent"
// import FetchData from './components/FetchData'  
// import { BrowserRouter, Route } from 'react-router-dom'

// export default function App() {

//   return (
//     <div>
//       <h2>JOB Portal</h2>
//       <FunctionalComponent name="Rahul" course="b.tech" />
//       <FetchData />
      {/* <BrowserRouter>

      <Routes>
        <Route path="/" element={<h2>Home Page</h2>} />
        <Route path="/about" element={<h2>About Page</h2>} />
        <Route path="/contact" element={<h2>Contact Page</h2>} /> 
      </Routes>
//       </BrowserRouter> */}
//     </div>
//   )
// }

import React from 'react'
import FunctionalComponent from "./components/FunctionalComponent"
import FetchData from './components/FetchData'

export default function App() {
  return (
    <div>
      <h2>JOB Portal</h2>
      <FunctionalComponent name="Rahul" course="b.tech" />
      <FetchData />
    </div>
  )
}