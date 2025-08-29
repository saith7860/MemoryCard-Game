import { useState,useEffect } from "react"
import Header from "./components/Header";
import Card from "./components/Card";
const App = () => {
  const [score,setScore]=useState(0);
  const [bestScore,setBestScore]=useState(0)
  return (
    <div>
   <Header score={score} bestScore={bestScore} />
   <Card score={score} setScore={setScore} bestScore={bestScore} setBestScore={setBestScore}/>
    </div>
  )
}

export default App;