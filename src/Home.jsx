import styles from "./Home.module.css";
import Profile from "./assets/profile-cropped.jpg";

function Home() {
	return (
		<div className={styles.home}>
			<div className={`${styles.widget} ${styles.widgetRightAligned}`}>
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
			<div className={`${styles.widget} ${styles.widgetLeftAligned}`}>
				<div className={styles.flexColumn}>
					<h2>Skills</h2>
					<ul>
						<li>
							<b>Web Track:</b> HTML CSS Javascript React
						</li>
						<li>
							<b>Low level Track:</b> C C++
						</li>
						<li>
							<b>Data Science Track:</b> Python SQL
						</li>
						<li>
							<b>Linux Enthusiast</b>
						</li>
					</ul>
				</div>
				<div className={styles.education}>
					<h2>Education</h2>
					<div className={styles.flexTwoBoxes}>
						<div>
							<ul>
								<li>
									<b>İstanbul Technical University</b>
								</li>
								<li>Mathematical Engineering</li>
								<li>4-th year</li>
							</ul>
						</div>
						<hr className={styles.line} />
						<div>
							<ul>
								<li>
									<b>42 Türkiye</b>
								</li>
								<li>Software Development Program</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
			<div className={styles.widget}>
				<div className={styles.contact}>
					<h2>Contact</h2>
					<div className={styles.linkContainer}>
						<a
							href="https://github.com/yunemak"
							className={styles.link}
						>
							Github
						</a>
						<a
							href="https://www.linkedin.com/in/yunus-emre-ak-83b103249/"
							className={styles.link}
						>
							Linkedin
						</a>
						<a
							href="https://dev.to/yunemak"
							className={styles.link}
						>
							DevBlog
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Home;
