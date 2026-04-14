"use client"
import spaceships from "@/spaceships.json"
import Link from "next/link"
import styles from "../page.module.css"

export default function Bomber(){
    
    interface Spaceship{
        id:number,
        name:string,
        model:string,
        category:string,
        description:string,
        imageUrl:string,
    }

    
    return(
        <div className={styles.main}>
            <h1>Bomber</h1>
            <div className={styles.btnDiv}>
                {spaceships.filter((ship:Spaceship)=>ship.category==="Bomber").map((ship:Spaceship)=>(
                    <Link className={styles.linkBtn} key={ship.id} href={`/spaceships/${ship.id}`}>{ship.name}</Link>
                ))}
            </div>
        </div>
    )
}