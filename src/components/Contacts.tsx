export default function Contacts() {
	return (
		<div className="text-[#fff] bg-[#000] p-10 rounded-lg m-10">
			<div className="text-[#fff] bg-[#000] p-10 rounded-lg m-10">
				<h1 className="text-2xl font-bold m-5">Contact Us</h1>
				<p className="text-gray-600 m-5">If you have any questions or inquiries, please reach out to us at:</p>
				<ul className="list-disc list-inside m-5">
					<li>Email: support@apple.com</li>
					<li>Phone: 1-800-MY-APPLE</li>
					<li>Address: 1 Infinite Loop, Cupertino, CA 95014</li>
				</ul>

				<p className="text-gray-600 m-5">
					Apple Park, also known as Apple Campus 2, is the corporate headquarters of Apple Inc., located in Cupertino, California, United States. It was opened to employees in April 2017, while
					construction was still underway. It replaced Apple Campus as the company's corporate headquarters.
				</p>
			</div>
			<img src="../../public/assets/contact1.png" alt="" />
		</div>
	);
}
