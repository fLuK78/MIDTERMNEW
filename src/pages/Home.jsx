// src/pages/Home.js
import React from "react";
import Button from "../components/Button";
import CardList from "../components/CardList";

const Home = () => {
  return (
    <>
      <section
        className="h-[60vh] md:h-[70vh] bg-cover bg-center flex items-center justify-center text-white relative"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="container mx-auto p-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 drop-shadow-md">
            Welcome to the website for seafood tourists.
          </h2>
          <p className="text-base sm:text-lg lg:text-xl mb-8 font-semibold drop-shadow-md">
            Recommend seaside tourist attractions and restaurants with fresh
            seafood from all over Thailand.
          </p>
        </div>
      </section>

      <main className="container mx-auto my-6 p-4">
        <h2 className="text-xl font-semibold mb-3">
          Recommended tourist attractions
        </h2>
        <p className="text-gray-700 mb-3 text-sm">
          Choose to visit provinces famous for seafood such as Samut Songkhram,
          Chonburi, Phuket, and many more.
        </p>
        <hr className="text-purple-200 mb-3" />
        <CardList />
        <div className="flex justify-end mt-3"></div>
      </main>

      <section className="bg-gradient-to-r from-yellow-800 to-yellow-500 text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-4 tracking-tight">
            Discover Our Mission
          </h2>
          <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-6 leading-relaxed">
            We’re passionate about connecting seafood lovers with the best
            coastal experiences in Thailand. From hidden seaside gems to the
            freshest seafood dining spots — our goal is to guide your journey
            with curated recommendations and inspiration.
          </p>
          <div className="mt-8">
            <span className="inline-block text-sm font-semibold tracking-wide bg-black/30 px-4 py-2 rounded-full">
              Crafted with ❤️ by Pakawat Suwannakerd
            </span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
