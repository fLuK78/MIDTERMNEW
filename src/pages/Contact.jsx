import React from "react";

const Contact = () => {
  return (
    <section className="bg-gray-100 min-h-screen flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden max-w-5xl w-full">
        <div className="md:w-1/2 h-80 md:h-auto">
          <img
            src="https://i.pinimg.com/736x/13/a0/c0/13a0c0f2bb56e81696e0e8b8e681f5ae.jpg"alt="Contact"
            className="w-full h-full object-cover"/>
         </div>

        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-black mb-6 text-center">Contact Us </h2>

          <p className="text-gray-800 text-lg mb-4">
            <span className="font-bold">Name:</span>{" "}
            <strong>Pakawat Suwannakerd</strong></p>

          <ul className="space-y-4 text-gray-700 text-lg">
            <li className="flex items-start gap-2 font-bold">
              <span>📍</span>
              <span>America</span></li>
            <li className="flex items-start gap-2 font-bold">
              <span>📞</span>
              <span>(+66) 098-529-4615</span> </li>
            <li className="flex items-start gap-2 font-bold">
              <span>✉️</span>
              <span>kuki78za@gmail.com</span></li>
          </ul>

          <div className="mt-8 text-center"></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
