import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";

export const ImageSlider = ({
  header,
  name,
  desc,
  title,
  image,
}: {
  header?: string;
  name?: string;
  desc?: string;
  title?: string;
  image?: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      className="relative w-[284px] h-[450px] lg:h-[395px] lg:w-[395px]  overflow-clip text-left"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={clsx(
          "absolute top-0 left-0 w-full h-full flex flex-col font-fraktion  text-left  text-white bg-[#7B3E29] transition-all duration-500 lg:px-6 pl-2 py-3",
          isHovered ? "translate-x-0" : "translate-x-full",
        )}
      >
        <p className=" text-[27px] md:text-[27px] font-bold lg:mb-3 mb-2 leading-[34px] text-[#FDEE7A]">
          {header}
        </p>
        {desc?.split("\\n").map((item, index) => (
          <p
            key={index}
            className=" text-[17px] lg:text-[19px] leading-[22.5px] font-light mb-2 text-[#FDEE7A]"
          >
            {item}
          </p>
        ))}
      </div>
      <div
        className={clsx(
          "w-[284px] h-[450px] md:w-full md:h-full transition-transform duration-500  ",
          isHovered ? "-translate-x-full" : "translate-x-0",
        )}
      >
        <Image
          src={`/${image}.png`}
          alt={name ? name : "ACF"}
          fill
          quality={100}
          className=" object-cover "
        />

        <div
          className={clsx(
            "absolute bottom-0 right-full w-full font-fraktion   p-4 text-white transition-transform duration-500",
            isHovered ? "translate-x-0 " : "translate-x-full"
          )}
        >
          <p className="text-[17.38px] tracking-[-0.82px] font-bold -mb-2">
            {title}
          </p>
          <p className="text-[27.38px] tracking-[-0.82px] font-bold mb-1">
            {name}
          </p>
        </div>
      </div>
    </div>
  );
};
