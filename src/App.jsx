import { useState, useEffect } from 'react'
import s from './App.module.css'
import { api } from './api/api'
import { Card } from './components/card'

function App() {
  const [data, setData] = useState([])
  const [searchName, setSearchName] = useState("")
  const [searchPage, setSearchPage] = useState("")

  useEffect(() => {
    api.get(`/characters/?name=${searchName}&page=${searchPage}`).then((response) => {
      setData(response.data)

    }).catch((error) => {
      console.error("NÃO FOI POSSÍVEL ACESSAR API", error)
    })
  }, [searchPage, searchName])

  return (
    <>
      <h1 className={s.title}>Harry Potter Characters</h1>
      <main>
        

      <div className={s.wrapCards}>
        {data.map((item, index) => {
          return(
            <div key={index}>
              <Card image={item.image} name={item.name} house={item.house}/>
            </div>

          ) 
        })}
      </div>
    </main>
    </>
  )
}

export default App
