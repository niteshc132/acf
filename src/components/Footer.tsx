import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { socialLinks } from "./Header";

export const Footer = () => {
  return (
    <footer className="flex flex-col justify-between w-full">
      <div className="bg-brown-500 text-yellow-500 p-6">
        <div className="flex space-x-2 pl-5 pt-3">
          {socialLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="h-11 w-11"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={link.icon} className="h-6 w-6" />
            </Link>
          ))}
        </div>
        <div className="flex flex-col-reverse justify-between md:flex-row">
          <div className="pt-8 md:pt-16 font-light font-fraktion text-xs lg:text-base">
            © Auckland Climate Festival 2023 ·{" "}
            <Link
              href="https://aucklandclimatefestival.co.nz/home/privacy-policy/"
              className="hover:text-[#FEF39F] underline"
            >
              Privacy Policy
            </Link>{" "}
            ·{" "}
            <Link
              href="https://aucklandclimatefestival.co.nz/website-terms-of-use/"
              className="hover:text-[#FEF39F] underline"
            >
              Website Terms of Use
            </Link>
          </div>
          <div className="flex flex-col pt-8 md:pt-2 lg:pt-4">
            <div className="font-light tracking-wide font-neueHaas text-xs ">
              Brought to you by
            </div>
            <Link href="https://www.sixgenerations.co.nz/">
              <Image
                src="/six-generations-logo.webp"
                alt="Six Generations Logo"
                width="144"
                height="60"
                className="object-contain w-[144px] h-[60px]"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
