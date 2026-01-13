import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft } from "./ChevronLeft";
import { ChevronRight } from "./ChevronRight";
import Link from "next/link";

const images = [
  {
    imageurl:
      "https://knhajnsnkxcdjrnerxng.supabase.co/storage/v1/object/public/events/64e9dbab-f587-40a9-addd-06809e49bfb4.png",
    textLeft: "A month full of climate action",
    textRight: "31.08.23 — 29.09.23",
    hrefLeft: "https://www.google.com",
    hrefRight: "https://www.youtube.com",
  },
  {
    imageurl:
      "https://knhajnsnkxcdjrnerxng.supabase.co/storage/v1/object/public/events/c5302f12-8e72-4cfa-9360-715be858530a.jpg",
    textLeft:
      "A diffrent title, anything  title anything anything  title anything",
    textRight: "31.08.23 — 29.09.23",
    hrefLeft: "",
    hrefRight: "",
  },
];
interface ImageInfo {
  imageurl: string;
  textLeft: string;
  textRight: string;
  hrefLeft: string;
  hrefRight: string;
}
export const ImageCarousel = ({ images }: { images: ImageInfo[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const delay = 5000;
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, delay);

    return () => clearInterval(timer);
  }, [images, delay]);

  const nextSlide = () => setCurrentIndex((currentIndex + 1) % images.length);
  const prevSlide = () =>
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);

  const { imageurl, textLeft, textRight, hrefLeft, hrefRight } = images[
    currentIndex
  ] as ImageInfo;

  return (
    <div className="relative w-full font-fraktion">
      <button onClick={prevSlide} className="absolute z-40 top-1/2 left-2">
        <ChevronLeft className="w-10 h-10 mr-2 stroke-white stroke-2 hidden md:flex" />
      </button>
      <button onClick={nextSlide} className="absolute z-40 top-1/2 right-2">
        <ChevronRight className="w-10 h-10 mr-2 stroke-white stroke-2 hidden md:flex" />
      </button>
      <div className="relative">
        <Image
          src={imageurl}
          className="object-cover w-full h-[450px] md:h-[650px]"
          width={1440}
          height={650}
          alt={imageurl}
        />
        <Link href={hrefLeft}>
          {textLeft && (
            <p className="absolute bottom-0 left-0 p-2 text-white  text-[30px] md:text-[70px] max-w-full md:max-w-[75%] ml-2">
              {textLeft}

              <span className="md:hidden"> {textRight}</span>
            </p>
          )}
        </Link>

        {textRight && (
          <p className="hidden md:block md:absolute bottom-0 right-0 p-2 text-white text-[15px] md:text-[45px]  text-left max-w-[25%]">
            {textRight}
          </p>
        )}
      </div>
    </div>
  );
};
