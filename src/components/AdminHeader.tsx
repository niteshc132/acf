import Image from "next/image";
import Link from "next/link";

export const adminNavigation = [
  { name: "Events", href: "/admin/events" },
  { name: "Organisations", href: "/admin/organisations" },
];

export const AdminHeader = () => {
  return (
    <header>
      <nav className="pb-6" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-yellow-500 lg:border-none">
          <div className="flex items-center">
            <Link href="/admin">
              <div className="relative w-20 h-20">
                <Image
                  src="/logo.png"
                  alt="Auckland Climate Festival Logo"
                  fill
                  className="object-contain cursor-pointer"
                />
              </div>
            </Link>
            <div className="ml-10 space-x-8">
              {adminNavigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium hover:text-yellow-500"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
    // <header className="flex justify-between p-1 lg:p-8">
    //   <Link href="https://aucklandclimatefestival.co.nz/">
    //     <div className="relative w-[150px] h-[58px] md:w-[144px] md:h-[88px] lg:w-[250px]">
    //       <Image
    //         src="/logo.webp"
    //         alt="Auckland Climate Festival Logo"
    //         layout="fill"
    //         className="object-contain cursor-pointer"
    //       />
    //     </div>
    //   </Link>
    //   <div className="flex items-center gap-6">
    //     {links.map((link) => (
    //       <Link key={link.href} href={link.href}>
    //         <a
    //           target="_blank"
    //           rel="noopener noreferrer"
    //           className="hidden md:block"
    //         >
    //           <FontAwesomeIcon icon={link.icon} className="h-6 w-6" />
    //         </a>
    //       </Link>
    //     ))}
    //     <div className="ml-4">
    //       <PlusIcon className="w-10 h-10 mr-2" />
    //     </div>
    //   </div>
    // </header>
  );
};
