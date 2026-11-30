export default function Footer() {
	return (
		<footer className="text-[#fff] bg-gray-800 px-[25px] rounded-lg m-10 flex justify-between items-center">
			<div id="logo">
				<a href="" className="m-6">
					<img src="../../public/assets/Apple.png" alt="Logo" className="h-12" />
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
		</footer>
	);
}
