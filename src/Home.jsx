import styles from "./Home.module.css";
import Profile from "./assets/profile-cropped.jpg";

function Home() {
	return (
		<div className={styles.home}>
			<div className={styles.widget}>
				<div className={styles.textContainer}>
					<p>
						I am a fourth-year Mathematical Engineering student at
						Istanbul Technical University. I enjoy applying
						mathematical thinking and problem-solving skills to
						computer science and software development. My main
						interests include algorithms, data structures, computer
						networks, low-level programming, and data science. I
						enjoy building personal projects, exploring new
						technologies, and continuously improving my technical
						skills by applying what I learn to real-world problems.
					</p>
				</div>
				<div className={styles.imgContainer}>
					<img src={Profile} />
				</div>
			</div>
		</div>
	);
}

export default Home;
