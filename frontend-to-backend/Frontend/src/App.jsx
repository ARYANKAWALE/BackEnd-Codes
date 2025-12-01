
import './App.css'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(()=>{
    axios.get('/api/jokes')
    .then((response)=>{
      setJokes(response.data)
    }).catch((error)=>{
      console.log(error)
    })
  })

  return (
    <>
      <div>
        <h1>Jokes</h1>
        <p>jokes {jokes.length}</p>

        {
          jokes.map((joke,index)=>(

            <div key={joke.id}>
              <h2>{joke.title}</h2>
              <p>{joke.joke}</p>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default App
