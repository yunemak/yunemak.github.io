import styles from "./Styles.module.css";

export const WebDev = () => {
	return (
		<div className={styles.mainContainer}>
			<h1>Web Development Projects</h1>
			<div>
				<h2>To do List</h2>
				<div className={styles.gridContainer}>
					<div>1</div>
					<div>2</div>
				</div>
			</div>
		</div>
	);
};
