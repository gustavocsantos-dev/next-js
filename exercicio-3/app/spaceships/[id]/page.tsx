"use client"

import spaceships from "@/spaceships.json"
import Image from "next/image"
import styles from "./page.module.css"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function SpaceshipDetail(){
    
    interface Spaceship{
        id:number,
        name:string,
        model:string,
        category:string,
        description:string,
        imageUrl:string,
    }

    const params = useParams()
    const idUrl = params.id

    const ship = spaceships.find((s: Spaceship) => s.id === Number(idUrl))




    if (!ship) {
        return(
            <div className={styles.main}>
                <h1>Nave não encontrada</h1>
                <Link className={styles.linkBtn} href="/spaceships">Voltar para Espaçonaves</Link>
            </div>
        )
    }

    const nextId = ship.id + 1


    return(
        <div className={styles.main}>
            <h1>{ship.name}</h1>
            <Image 
                src={ship.imageUrl}
                alt={ship.name}
                height={500}
                width={700}
            >

            </Image>
            <p>Classe: {ship.category}</p>
            <p>Modelo: {ship.model}</p>
            <p>{ship.description}</p>
            <div className={styles.btnDiv}>
                <Link className={styles.linkBtn} href="/spaceships">Voltar para Espaçonaves</Link>
                <Link className={styles.linkBtn} href={`/spaceships/${nextId}`}>Próxima</Link>
            </div>
        </div>
    )
}