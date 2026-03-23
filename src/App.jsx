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

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Alljobs from "./components/pages/alljobs";
import About from "./components/pages/about";
import Navbar from "./components/pages/navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Alljobs />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;