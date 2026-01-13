import Image from "next/image";
import {
  faInstagram,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PlusIcon } from "./PlusIcon";
import { MinusIcon } from "./MinusIcon";
import { useState } from "react";
import Link from "next/link";

const links = [
  {
    name: "2023 Programme",
    href: "/2023-programme",
  },
  {
    name: "Theme",
    href: "/theme2023",
  },
  {
    name: "Host an event",
    href: "/host",
  },
  {
    name: "News",
    href: "/news",
  },
  {
    name: "About",
    href: "/about/",
  },
  {
    name: "Our kaupapa",
    href: "/our-kaupapa",
  },
  {
    name: "Partners",
    href: "/partners",
  },
  {
    name: "Meet the team",
    href: "/team/",
  },
  {
    name: "FAQs",
    href: "/faq",
  },
  // {
  //   name: "2022 Highlights",
  //   href: "https://aucklandclimatefestival.vercel.app/media",
  // },
  {
    name: "Contact us",
    href: "/contact/",
  },
];

export const socialLinks = [
  {
    href: "https://www.instagram.com/aucklandclimatefestival/",
    icon: faInstagram,
  },
  {
    href: "https://www.linkedin.com/company/auckland-climate-festival/",
    icon: faLinkedin,
  },
  {
    href: "https://www.youtube.com/channel/UCznpKDRETjQswX_K3VNCl5Q",
    icon: faYoutube,
  },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="flex justify-between py-4 lg:py-8 -ml-1">
        <Link href="/">
          <div className="relative w-[150px] h-[58px] md:w-[144px] md:h-[88px] lg:w-[250px]">
            <Image
              src="/logo.webp"
              alt="Auckland Climate Festival Logo"
              fill
              className="object-contain cursor-pointer"
            />
          </div>
        </Link>
        <div className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={`/${link.href}`}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block text-black"
            >
              <FontAwesomeIcon icon={link.icon} className="h-6 w-6" />
            </a>
          ))}
          <button className="ml-4 text-black" onClick={() => setOpen(!open)}>
            {!open ? (
              <PlusIcon className="w-10 h-10 mr-2" />
            ) : (
              <MinusIcon className="w-10 h-10 mr-2" />
            )}
          </button>
        </div>
      </header>
      {open && (
        <div className="lg:pb-12">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-neueHaas font-normal block text-right text-xl py-2 pr-4 lg:pr-8 tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </>
  );
};
