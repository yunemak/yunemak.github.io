import styles from "./Background.module.css";

const Background = () => {
	return (
		<div className={styles.gridContainer}>
			<div>
				<h1>Education</h1>
				<h2>İstanbul Technical University</h2>
				<ul>
					<li>Started at 2022</li>
					<li>Mathematical Engineering</li>
					<li>4th year student</li>
				</ul>
				<h2>42 İstanbul</h2>
				<ul>
					<li>Started at 2025</li>
					<li>Software Development Program</li>
				</ul>
			</div>
			<div>
				<h1>Interests</h1>
				<ul>
					<li>Data Science</li>
					<li>Cybersecurity</li>
					<li>Web Development</li>
					<li>Linux</li>
					<li>Network Technologies</li>
				</ul>
			</div>
		</div>
	);
};

export default Background;
