"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import image1 from "../(assets)/image1.svg";
import image2 from "../(assets)/image.jpg";
function AboutWidget() {
  const galleryRef = useRef(null);
  const imgsrc ="https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp";

  // ✅ State to hold all images
  const [images, setImages] = useState([
    { id: 1, src: imgsrc, alt: "Image 1" },
    { id: 2, src: imgsrc, alt: "Image 2" },
    { id: 3, src: imgsrc, alt: "Image 3" },
    { id: 4, src: imgsrc, alt: "Image 4" },
  ]);

  // ✅ Scroll functions
  const scrollLeft = () => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  // ✅ Add Image button handler
  const handleAddImage = () => {
    const newId = images.length + 1;
    const newImage = {
      id: newId,
      src: imgsrc,
      alt: `Image ${newId}`,
    };
    setImages((prev) => [...prev, newImage]);

    // Optional: Auto-scroll to the right when a new image is added
    setTimeout(() => {
      if (galleryRef.current) {
        galleryRef.current.scrollTo({
          left: galleryRef.current.scrollWidth,
          behavior: "smooth",
        });
      }
    }, 100);
  };

  return (
    <div className="min-w-full sm:w-fit rounded-xl my-auto max-h-fit bg-[#343A41] p-3 sm:p-4 max-w-full flex gap-3 sm:gap-2 shadow-black shadow-md min-h-1/2 overflow-visible">
      {/* Image */}
      <div className="flex justify-center sm:justify-start h-fit">
        <Image
          width={30}
          height={30}
          src={image1}
          alt="Image"
          className="min-w-6 min-h-6 sm:w-auto sm:h-auto"
        />
      </div>

      {/* Navbar and Content */}
      <div className="flex flex-col grow gap-6 overflow-visible">
        {/* Navbar */}
        <div className="flex justify-between items-center px-3 sm:px-4 rounded-xl gap-2 w-full">
          <h2 className="bg-[#171717] px-10 py-4 text-white rounded-xl">
            Gallery
          </h2>

          <div className="flex gap-5 justify-between">
            {/* ✅ Add Image Button */}
            <button
              onClick={handleAddImage}
              className="text-white font-mono text-xs bg-[#41474E] px-8 py-3 rounded-full shadow-[6px_6px_4px_#2C3035,-2px_-2px_7px_#5D6268] tracking-tight hover:bg-[#4D5359] active:bg-[#6C86A6] hover:cursor-pointer"
            >
              + ADD IMAGE
            </button>

            <button
              onClick={scrollLeft}
              className="font-mono text-xs bg-[#1F2124] p-4 rounded-full shadow-[12px_12px_10px_#2C3035,-4px_-4px_12px_#5D6268] tracking-tight active:bg-[#6C86A6] text-[#6F787C] active:text-white hover:bg-[#181A1D] hover:cursor-pointer"
            >
              <FaArrowLeft className="rounded-full text-inherit" />
            </button>

            <button
              onClick={scrollRight}
              className="font-mono text-xs bg-[#1F2124] hover:bg-[#181A1D] hover:cursor-pointer p-4 rounded-full shadow-[12px_12px_10px_#2C3035,-4px_-4px_12px_#5D6268] tracking-tight active:bg-[#6C86A6] text-[#6F787C] active:text-white"
            >
              <FaArrowRight className="rounded-full text-inherit" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div
          ref={galleryRef}
          className="text-sm sm:text-base sm:mt-0 text-[#969696] mx-2 flex gap-3 scrollbar-hide scroll-smooth overflow-x-auto group px-3 py-4 overflow-y-visible"
        >
          {images.map((img) => (
            <ImageComponent key={img.id} src={img.src} alt={img.alt} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutWidget;

// ✅ Pop-out Image Component (no extra div)
const ImageComponent = ({ src, alt }) => {
  return (
    <img
      src={src}
      alt={alt}
      className="rounded-2xl transition-transform duration-500 ease-out 
                 origin-bottom-left hover:scale-105 hover:shadow-[0_10px_25px_rgba(0,0,0,0.6)]
                 hover:-rotate-2 hover:z-10 hover:grayscale-0 grayscale 
                 will-change-transform block"
      style={{
        width: "200px",
        height: "200px",
        objectFit: "cover",
      }}
    />
  );
};

