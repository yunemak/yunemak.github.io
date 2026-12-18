import { Outlet } from "react-router";
import Navbar from "@/components/Navbar/Navbar.jsx";
import Footer from "@/components/Footer/Footer";

import styles from "./Layout.module.css";

const Layout = () => {
	return (
		<>
			<Navbar />
			<main className={styles.mainContainer}>
				<Outlet />
			</main>
			<Footer />
		</>
	);
};

export default Layout;
