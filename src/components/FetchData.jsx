// import React, { useEffect, useState } from 'react'

// export default function FetchData() {
//     const [data, setData] = useState([])
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState(null)

//     useEffect(() => {
//         fetch("https://jsonfakery.com/jobs")
//             .then(res => {
//                 return res.json()
//             })
//             .then(data => {
//                 setData(data)
//                 setLoading(false)
//                 console.log(data);
//             })
//             .catch(err => {
//                 setError(err.message)
//                 setLoading(false)
//                 console.error('Fetch error:', err)
//             })
//     }, [])

//     if (loading) {
//         return <div>Loading jobs...</div>
//     }

//     if (error) {
//         return <div>Error: {error}</div>
//     }

//     return (
//         <div>
//             <h3>Fetched Jobs:</h3>
//             <ul>
//                 {data.map((job, index) => (
//                     <li key={index}>{job.title} - {job.company}</li>
//                 ))}
//             </ul>
//         </div>
//     )
// }

import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function FetchData() {
  const [books, setBooks] = useState([])

  useEffect(() => {
    axios.get("https://openlibrary.org/search.json?q=javascript")
      .then(res => {
        setBooks(res.data.docs.slice(0, 10)) 
      })
      .catch(err => {
        console.log(err)
      })
  }, [])

  return (
    <div>
      <h2>Books</h2>
      {books.map((book, index) => (
        <div key={index}>
          <h3>{book.title}</h3>
          <p>Author: {book.author_name?.[0]}</p>
        </div>
      ))}
    </div>
  )
}