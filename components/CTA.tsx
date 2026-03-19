export default function CTA() {
    return (
      <section className=" bg-gray-800  py-16">
        <div className="max-w-4xl  mx-auto px-6 text-center text-black">
          <h2 className="text-3xl font-bold mb-4">
            Boost your productivity. Start using our app today.
          </h2>
          <div className="flex justify-center space-x-4 mt-6">
            <button className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-100 transition">
              Get started
            </button>
            <a
              href="#"
              className="inline-flex items-center font-semibold hover:text-gray-200 transition"
            >
              Learn more →
            </a>
          </div>
        </div>
      </section>
    );
  }
  