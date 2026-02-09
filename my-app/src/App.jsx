import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import logo from "./assets/car.jpg.webp";
import logo1 from "./assets/download.jpg";
import logo2 from "./assets/spring копія.jpg";
import logo3 from "./assets/winter копія.jpg";


import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const name = "Кіра";
  const sum1 = 8;
  const sum2 = 7;
  const age = 15;
  const student1 = "Кіра";
const student2 = "Оля";
const score1 = 95;
const score2 = 87;
const average = (score1 + score2) / 2;


  return (
    <>
      <div>
       <h1>Привіт, React  </h1>
        <h2>Мене звати {name} </h2>
        <p>Сума: {sum1 + sum2}</p>
        <p>Різниця: {sum2 - sum1}</p>
        <h1>Мій профіль</h1>
        <p>Мені {age}</p>
      </div>
      <div className='box'>
        <h1 className='title'>JSX працює!</h1>
        <p className='description'>Я вивчаю React</p>
      </div>

    <div>
      <h1>Результати учнів</h1>

      <table border="1" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Ім'я</th>
            <th>Бал</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{student1}</td>
            <td>{score1}</td>
          </tr>
          <tr>
            <td>{student2}</td>
            <td>{score2}</td>
          </tr>
        </tbody>
      </table>

      <p>Середній бал: {average}</p>
    </div>
    <div>
    <h1>Мої картинки</h1>
    <div className='immg'>
      <img  className='imges'  src={logo} alt="Мій логотип" width="200"  />
      <img  className='imge'  src={logo1} alt="Мій логотип" width="200" />
      <img className='imgs' src={logo2} alt="Мій логотип" width="200"></img>
      <img className='imgsss' src={logo3} alt="Мій логотип" width="200"></img>

      </div>
    </div>
      
    
    </>
  )
}

export default App
