export default function Section() {
	return (
		<>
			<section className="flex items-center justify-center space-x-8 px-[110px] bg-[#00c1]">
				<div className="">
					<h1 className="text-2xl font-bold m-5">About Us</h1>
					<p className="text-gray-600 m-5">
						Apple Inc. is an American multinational corporation and technology company headquartered in Cupertino, California, in Silicon Valley. It is best known for its consumer electronics,
						software, and services. Founded in 1976 as Apple Computer Company by Steve Jobs, Steve Wozniak and Ronald Wayne, the company was incorporated by Jobs and Wozniak as Apple Computer, Inc.
						the following year. It was renamed Apple Inc. in 2007 as the company had expanded its focus from computers to consumer electronics. Apple is the largest technology company by revenue, with
						US$391.04 billion in the 2024 fiscal year.
					</p>
				</div>
				<img src="../../public/assets/macbook-section.png" alt="" />
			</section>

			<section className="flex items-center justify-center space-x-8 px-[110px] bg-[#00c1]">
				<div className="">
					<h1 className="text-2xl font-bold m-5">Our Products</h1>
					<p className="text-gray-600 m-5">
						Apple offers a wide range of products, including the iPhone, iPad, Mac, Apple Watch, and Apple TV. Each product is designed with a focus on user experience, integrating hardware and
						software for seamless performance. Apple's commitment to innovation is evident in its product lineup, which features cutting-edge technology and design.
					</p>
				</div>
				<img src="../../public/assets/products-section.png" alt="" />
			</section>
		</>
	);
}
