import React from "react";

const RestaurantPage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-center items-center px-8 py-4 shadow-md">
        <h1 className="text-2xl font-bold text-red-600">FoodieHub</h1>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16">
        {/* Text Left */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h2 className="text-4xl font-extrabold mb-4">
            Delicious Food Delivered Fast
          </h2>
          <p className="text-gray-600 mb-6">
            Explore our wide range of freshly made pizzas, burgers, and pastas. 
            Order now and satisfy your cravings in minutes!
          </p>
          <button className="px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition">
            Order Now
          </button>
        </div>

        {/* Image Right */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="Delicious Pizza"
            className="rounded-2xl shadow-lg w-96"
          />
        </div>
      </section>
    </main>
  );
};

export default RestaurantPage;
