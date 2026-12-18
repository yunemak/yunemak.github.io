import styles from "./Background.module.css";

const Background = () => {
	return (
		<div className={styles.gridContainer}>
			<div className={styles.gridImage}>Education</div>
			<div className={styles.gridText}>
				<p>High School: Mehmet Niyazi Altuğ Anadolu Lisesi</p>
				<p>University: İstanbul Technical University</p>
			</div>
		</div>
	);
};

export default Background;
