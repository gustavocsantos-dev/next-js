"use client"
import spaceships from "@/spaceships.json"
import Link from "next/link"
import styles from "../page.module.css"
export default function Capitalship(){
    
    interface Spaceship{
        id:number,
        name:string,
        model:string,
        category:string,
        description:string,
        imageUrl:string,
    }
    

    return(
        <div  className={styles.main}>
            <h1>Capital Ship</h1>
            <div className={styles.btnDiv}>
                {spaceships.filter((ship:Spaceship)=>ship.category==="Capital Ship").map((ship:Spaceship)=>(
                    <Link className={styles.linkBtn} key={ship.id} href={`/spaceships/${ship.id}`}>{ship.name}</Link>
                ))}
            </div>
        </div>
    )
}