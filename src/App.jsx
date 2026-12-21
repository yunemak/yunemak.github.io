import { Link, Outlet } from "react-router";
import styles from "./App.module.css";

function App() {
	return (
		<>
			<nav className={styles.menu}>
				<Link to="/" className={styles.link}>
					Home
				</Link>
				<Link to="Projects" className={styles.link}>
					Projects
				</Link>
			</nav>
			<main>
				App
				<Outlet />
			</main>
		</>
	);
}

export default App;
