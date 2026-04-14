import styles from "./page.module.css"
import { PlanetsManager } from "@/components/PlanetsManager"


function wait(ms:number){
  return new Promise(resolve=>{
    setTimeout(()=>resolve(true),ms)
  })
}

export default async function Home(){
  wait(4000)
  const response = await fetch('http://localhost:3000/api/planets')
  const data = await response.json()
  
  return(
    <div className={styles.page}>
      <h1>Planetas</h1>
      <PlanetsManager startingPlanets={data}/>
    </div>
  )
}