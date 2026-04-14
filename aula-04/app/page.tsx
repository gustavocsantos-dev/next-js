"use client"

import { Card, Heading } from "@radix-ui/themes"
import styles from "./page.module.scss"
import Image from "next/image";


export default function Home() {

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <nav>
          <ul>
            <li><a href="#">Link 1</a></li>
            <li><a href="#">Link 2</a></li>
            <li><a href="#">Link 3</a></li>
          </ul>
        </nav>
      </header>
      <main className={styles.main}>
        <Heading as="h1">Olá, Next.js!</Heading>

        <Card>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
          <ul>
            <li>
              <div>Via Láctea</div>
              <Image src="/via-lactea.jpg" alt="Via Lactea" width={400} height={225} />
            </li>
            <li>
              <div>Andromeda</div>
              <Image src="https://science.nasa.gov/wp-content/uploads/2023/04/hs-2015-02-a-hires_jpg-jpg.webp" alt="Andromeda" width={400} height={225}/>
              </li>
            <li>Item 3</li>
          </ul>
        </Card>
      </main>
    </div>
  );
}