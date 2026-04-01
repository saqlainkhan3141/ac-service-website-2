import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const ShuffleHero = () => {
  return (
    <section className="w-full px-8 py-24 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 max-w-7xl mx-auto bg-white">
      <div>
        <span className="block mb-4 text-xs md:text-sm text-blue-600 font-bold uppercase tracking-[0.2em]">
          Expertise in Action
        </span>
        <h3 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          See Our Latest Work
        </h3>
        <p className="text-base md:text-lg text-gray-600 my-4 md:my-6 leading-relaxed">
          From residential split AC installations to complex commercial repairs. 
          Swipe through to view the top-notch quality and care we deliver to every home in Mumbai.
        </p>
        <a href="#book">
          <button className={
            "bg-blue-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 flex items-center gap-2"
          }>
            Book Your Service
          </button>
        </a>
      </div>
      <ShuffleGrid />
    </section>
  );
};

const shuffle = (array: (typeof squareData)[0][]) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

const squareData = [
  { id: 1, src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=60" },
  { id: 2, src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=60" },
  { id: 3, src: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=400&q=60" },
  { id: 4, src: "https://plus.unsplash.com/premium_photo-1663040327318-ab934c95bd58?auto=format&fit=crop&w=400&q=60" },
  { id: 5, src: "https://plus.unsplash.com/premium_photo-1661882062758-a53d100d11cc?auto=format&fit=crop&w=400&q=60" },
  { id: 6, src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=400&q=60" },
  { id: 7, src: "https://images.unsplash.com/photo-1601628828688-632f38a5a7d0?auto=format&fit=crop&w=400&q=60" },
  { id: 8, src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=60" },
  { id: 9, src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=60" },
  { id: 10, src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=60" },
  { id: 11, src: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=400&q=60" },
  { id: 12, src: "https://plus.unsplash.com/premium_photo-1663040327318-ab934c95bd58?auto=format&fit=crop&w=400&q=60" },
  { id: 13, src: "https://plus.unsplash.com/premium_photo-1661882062758-a53d100d11cc?auto=format&fit=crop&w=400&q=60" },
  { id: 14, src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=400&q=60" },
  { id: 15, src: "https://images.unsplash.com/photo-1601628828688-632f38a5a7d0?auto=format&fit=crop&w=400&q=60" },
  { id: 16, src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=60" }
];

const generateSquares = () => {
  return shuffle([...squareData]).map((sq) => (
    <motion.div
      key={sq.id}
      layout
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="w-full h-full rounded-xl overflow-hidden shadow-sm"
      style={{
        backgroundImage: `url(${sq.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    ></motion.div>
  ));
};

const ShuffleGrid = () => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [squares, setSquares] = useState(generateSquares());

  useEffect(() => {
    shuffleSquares();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const shuffleSquares = () => {
    setSquares(generateSquares());

    timeoutRef.current = setTimeout(shuffleSquares, 6000); // 6s to reduce layout-thrashing
  };

  return (
    <div className="grid grid-cols-4 grid-rows-4 h-[450px] gap-2 lg:h-[600px] mb-8 lg:mb-0">
      {squares.map((sq) => sq)}
    </div>
  );
};
