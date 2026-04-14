import Link from "next/link"
import styles from "./page.module.css"


export default function Categories(){
        return(
        <div className={styles.main}>
            <h1>Categorias</h1>
            <div className={styles.btnDiv}>
                <Link className={styles.linkBtn} href="/categories/starfighter">Starfighter</Link>
                <Link className={styles.linkBtn} href="/categories/freighter">Freighter</Link>
                <Link className={styles.linkBtn} href="/categories/corvette">Corvette</Link>
                <Link className={styles.linkBtn} href="/categories/capitalship">Capital Ship</Link>
                <Link className={styles.linkBtn} href="/categories/patrolcraft">Patrol Craft</Link>
                <Link className={styles.linkBtn} href="/categories/bomber">Bomber</Link>
                <Link className={styles.linkBtn} href="/categories/interceptor">Interceptor</Link>
                <Link className={styles.linkBtn} href="/categories/transport">Transport</Link>

            </div>
        </div>
    )
}