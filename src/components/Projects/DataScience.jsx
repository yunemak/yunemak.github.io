import styles from "./Styles.module.css";

export const DataScience = () => {
	return (
		<div className={styles.mainContainer}>
			<h1>Data Science Projects</h1>
			<div>
				<h2>Project Name</h2>
				<div className={styles.gridContainer}>
					<div>1</div>
					<div>2</div>
				</div>
			</div>
		</div>
	);
};
