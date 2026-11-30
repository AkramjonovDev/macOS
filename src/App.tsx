import "./index.css";
import Nav from "./components/Nav.tsx";
import Head from "./components/Head.tsx";
import Section from "./components/Section.tsx";
import Contact from "./components/Contacts.tsx";
import Footer from "./components/Footer.tsx";

function App() {
	return (
		<>
			<div>
				<Nav />
				<Head />
				<Section />
				<Contact />
				<Footer />
			</div>
		</>
	);
}

export default App;
