import styles from "./Technology.module.css";
import { Link } from "react-router";

const Technology = () => {
	return (
		<div className={styles.container}>
			<p>
				Check out my{" "}
				<Link className={styles.projects} to="/projects">
					projects
				</Link>
			</p>
			<div className={styles.techContainer}>
				<div>
					<h2>Web Dev</h2>
					<ul>
						<li>HTML</li>
						<li>CSS</li>
						<li>Javascript</li>
						<li>React</li>
					</ul>
				</div>
				<hr />
				<div>
					<h2>Data Science</h2>
					<ul>
						<li>Google Sheets</li>
						<li>Python</li>
						<li>SQL</li>
						<li>Tableau</li>
					</ul>
				</div>
				<hr />
				<div>
					<h2>Low Level</h2>
					<ul>
						<li>C</li>
						<li>C++</li>
					</ul>
				</div>
			</div>
		</div>
	);
};

export default Technology;
