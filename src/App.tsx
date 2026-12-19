import {ThousandGame} from "./components/ThousandGame/ThousandGame.js";
import styles from './App.module.css';


export function App() {

  return (
      <>
        <div className={styles.bg} aria-hidden="true">
          <img className={styles.spring} src="spring-short.jpg" alt=""/>
            <img className={styles.summer} src="summer-short.jpg" alt=""/>
              <img className={styles.autumn} src="autumn-short.jpg" alt=""/>
                <img className={styles.winter} src="winter-short.jpg" alt=""/>
        </div>
        <ThousandGame />
      </>
  )
}
