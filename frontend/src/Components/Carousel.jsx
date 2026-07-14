import { useState } from "react";

const images = ["/V.png", "/gt.png", "/V.png", "/V.png", "/V.png"];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <div className="w-full relative overflow-hidden">

      {/* ✅ Sliding track — all images in a row */}
      <div
        className="flex"
        style={{
          transform: `translateX(-${current * 100}%)`,
          transition: "transform 0.5s ease-in-out", 
        }}
      >
        {images.map((src, index) => (
          <div
            key={index}
            className="w-full flex-shrink-0" // ✅ each slide stays full-width
          >
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="w-full h-[200px] sm:h-[300px] md:h-[400px]
                         lg:h-[500px] xl:h-[600px] object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === current ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Prev */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-3 -translate-y-1/2 z-10 w-10 h-10
                   flex items-center text-black bg-white justify-center
                   rounded-full text-2xl hover:bg-black/60 hover:text-white"
      >‹</button>

      {/* Next */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 rounded-full bg-white right-3
                   -translate-y-1/2 z-10 w-10 h-10 flex items-center
                   justify-center text-2xl text-black hover:bg-black/60 hover:text-white"
      >›</button>

    </div>
  );
}