export default function Head() {
	return (
		<header>
			<div id="text" className="text-center py-4">
				<h1 className="text-3xl font-bold">Welcome to Our Website</h1>
				<p className="text-gray-600">We are glad to have you here.</p>
			</div>
			<main className="flex items-center justify-center space-x-8 py-8">
				<img className="px-20" src="../../public/assets/macbook.png" alt="Description of image" />
				<div id="text-head">
					<h1 className="text-2xl font-bold m-5">Discover the Future of Technology</h1>
					<p className="text-gray-600 m-5">Experience the best with our latest products.</p>
					<a href="../../shop.html" className="bg-blue-500 text-white px-4 py-2 rounded m-5 :hover border-blue-600">
						See Now
					</a>
				</div>
			</main>
		</header>
	);
}
