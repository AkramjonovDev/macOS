function Nav() {
	return (
		<nav className="flex justify-between items-center py-0 px-6 bg-gray-800 text-white">
			<div id="logo">
				<a href="" className="m-6 flex items-center">
					<img src="../../public/assets/Apple.png" alt="Logo" className="h-12" />
					<h2>Apple</h2>
				</a>
			</div>
			<div id="nav-links" className="space-x-4">
				<a href="" className="hover:underline">
					Home
				</a>
				<a href="" className="hover:underline">
					About
				</a>
				<a href="" className="hover:underline">
					Contact
				</a>
			</div>
		</nav>
	);
}

export default Nav;
