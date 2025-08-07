import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <section className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex items-center justify-center px-4">
        <div className="max-w-3xl text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
            Discover Tourist Attractions <br /> and Local Restaurants
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Explore the beauty of culture, nature, and cuisine from all across Thailand. Find hidden gems and unforgettable flavors.
          </p>
          
          <Link to="/location/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 shadow-md"
          >
            Start Exploring
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
