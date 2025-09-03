// import { motion } from "framer-motion";

// export default function Banner() {
//   return (
//     <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">
//       {/* Banner Image */}
//       <img
//         src="https://i.ibb.co.com/bRNJTpZS/gradenning.jpg"
//         alt="EcoMart Banner"
//         className="w-full h-auto object-cover rounded-2xl"
//       />

//       {/* Text Overlay */}
//       <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
//         <h2 className="text-4xl md:text-5xl font-extrabold text-green-900 drop-shadow-lg">
//           🌱 Welcome to{" "}
//           <span className="bg-gradient-to-r from-green-600 via-indigo-600 to-pink-700 inline-block text-transparent bg-clip-text">
//             EcoMart
//           </span>
//         </h2>
//         <h4 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-700 via-indigo-600 to-pink-700 inline-block text-transparent bg-clip-text mt-4">
//           Build your sustainable lifestyle with EcoMart—
//         </h4>
//         <p className="text-sm md:text-xl text-gray-100 max-w-2xl mt-3 drop-shadow-lg">
//           a next-gen e-commerce platform optimized for speed, security, and
//           customer experience.
//         </p>

//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className="mt-8 px-8 py-4 bg-white text-green-700 font-bold rounded-full shadow-xl hover:bg-green-700 hover:text-white transition"
//         >
//           Explore Now ⚡
//         </motion.button>
//       </div>
//     </div>
//   );
// }







import { motion } from "framer-motion";

export default function Banner() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">
      {/* Banner Image */}
      <img
        src="https://i.ibb.co.com/bRNJTpZS/gradenning.jpg"
        alt="EcoMart Banner"
        className="w-full h-auto object-cover rounded-2xl"
      />

      {/* Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="rounded-2xl p-6 md:p-10 text-center max-w-3xl mx-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            🌱 Welcome to{" "}
            <span className="bg-gradient-to-r from-green-400 via-indigo-400 to-pink-400 inline-block text-transparent bg-clip-text">
              EcoMart
            </span>
          </h2>

          <h4 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-green-300 via-indigo-400 to-pink-400 inline-block text-transparent bg-clip-text mt-3">
            Build your sustainable lifestyle with EcoMart—
          </h4>

          <p className="text-sm md:text-lg text-gray-100 mt-3">
            a next-gen e-commerce platform optimized for speed, security, and
            customer experience.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 px-6 md:px-8 py-3 md:py-4 bg-white text-green-700 font-bold rounded-full shadow-xl hover:bg-green-700 hover:text-white transition"
          >
            Explore Now ⚡
          </motion.button>
        </div>
      </div>
    </div>
  );
}
