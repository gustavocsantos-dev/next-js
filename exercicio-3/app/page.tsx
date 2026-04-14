import Link from "next/link";
import styles from "./page.module.css"

export default function Home() {
  return (
    <div className={styles.main}>
      <h1>Conheça as naves do Universo de Star Wars</h1>
      <Link className={styles.linkBtn} href="/spaceships">Ver Todas</Link>
    </div>
  );
}
