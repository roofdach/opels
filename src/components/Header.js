"use client";

import { usePathname, useRouter } from "next/navigation";
import Text from "@/components/Text";
import Image from "next/image";
import exampleImage from "../source/logo.png";
import burgerMenuIcon from "../source/Hamburger_icon_white.svg";
import discordIcon from "../source/discord-white-seeklogo-3.svg";
import Link from "next/link";
import logo from "../source/logo.png";
import { Drawer, DrawerTrigger, DrawerContent, DrawerTitle } from "./Drawer";

/**
 * Header component with navigation and mobile drawer
 */
const Header = ({ home = false, purchase = false, discord = false }) => {
  const router = useRouter();
  const pathname = usePathname();

  const homes = (e) => {
    e.preventDefault();
    if (pathname !== "/") {
      router.push("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const purchases = (e) => {
    e.preventDefault();
    if (pathname !== "/purchase") {
      router.push("/purchase");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinkClass = (isActive) =>
    `p-[1px] px-1.5 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-gray-500/20 shadow-[0_1px_1px_rgba(0,0,0,0.06)] border-t-[0.5px] border-white/10"
        : "hover:bg-gray-500/20"
    }`;

  const NavLink = ({ href, label, isActive, external = false, onClick }) => (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      scroll={!external}
      onClick={onClick}
      className={navLinkClass(isActive)}
    >
      <Text className="text-zinc-300/80 font-sans text-sm p-0.5">
        {label}
      </Text>
    </Link>
  );

  return (
    <>
      <header className="bg-[hsl(0,0%,0%,0.4)] backdrop-blur-md p-4 text-white sticky top-0 h-14 left-0 w-full flex justify-center z-50 shadow-xl transition-colors duration-300">
        <div className="flex items-center w-full">
          <div className="grow hover:opacity-85 transition-opacity duration-300" style={{ marginLeft: 'clamp(2rem, 6vw + 1rem, 24rem)' }}>
            <Link href="/" aria-label="Opal Home">
              <Image
                className="absolute top-3.5"
                src={exampleImage}
                alt="Opal logo"
                width={75}
                height={40}
              />
            </Link>
          </div>

          <Drawer>
            <DrawerTrigger asChild>
              <button
                className="hover:cursor-pointer rounded-[5px] transition-all duration-300 p-[0.15rem] sm:hidden"
                aria-label="Toggle navigation menu"
              >
                <Image
                  src={burgerMenuIcon}
                  alt="Burger menu icon"
                  width={24}
                  height={24}
                />
              </button>
            </DrawerTrigger>
            <DrawerContent className="sm:hidden !bg-[0B0B0D] pt-0 pb-4">
              <DrawerTitle className="sr-only">Mobile Navigation</DrawerTitle>
              <div className="mx-auto mt-4 h-2 w-24 rounded-full bg-zinc-800"></div>
              <div className="grid gap-1.5 p-4 text-center sm:text-left">
                <Link href="/" className="flex justify-center items-center transition-opacity hover:opacity-85">
                  <Image
                    alt="Opal logo"
                    src={logo}
                    draggable={false}
                    width={150}
                    height={32}
                    decoding="async"
                  />
                </Link>
              </div>
              <div className=" flex flex-col p-4   text-muted-foreground">
                <div className="divide-y divide-zinc-800">
                  <Link
                    href="/"
                    onClick={() => {
                      home({ preventDefault: () => {} });
                    }}
                    className="flex font-sans items-center justify-between bg-zinc-900 px-3 py-2 text-sm text-white transition-colors first:rounded-t-lg last:rounded-b-lg hover:bg-zinc-800"
                  >
                    Home
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house" aria-hidden="true">
                      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </svg>
                  </Link>
                  <Link
                    href="/purchase"
                    className="flex font-sans items-center justify-between bg-zinc-900 px-3 py-2 text-sm text-white transition-colors first:rounded-t-lg last:rounded-b-lg hover:bg-zinc-800"
                  >
                    Purchase
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag" aria-hidden="true">
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                      <path d="M3 6h18"></path>
                      <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                  </Link>
                  <Link
                    href="https://discord.gg/cosmicalts"
                    target="_blank"
                    className="flex font-sans items-center justify-between bg-zinc-900 px-3 py-2 text-sm text-white transition-colors first:rounded-t-lg last:rounded-b-lg hover:bg-zinc-800"
                  >
                    Discord
                    <svg role="img" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" className="size-5" width="20" height="20">
                      <title>Discord</title>
                      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"></path>
                    </svg>
                  </Link>
                </div>
                <Link
                  href="/dashboard"
                  target="_blank"
                  className="bg-blue-600 text-white font-sans hover:bg-blue-500 h-8 px-4 rounded-lg w-full mt-4 transition-colors flex items-center justify-center"
                >
                  Dashboard
                </Link>
              </div>
            </DrawerContent>
          </Drawer>

        </div>

        <div className="absolute hidden sm:flex bottom-3 rounded-lg h-7 w-[400px]">
          <nav className="flex space-x-5 mx-auto">
            <NavLink
              href="/"
              label="Home"
              isActive={home}
              onClick={homes}
            />
            <NavLink
              href="/purchase"
              label="Purchase"
              isActive={purchase}
              onClick={purchases}
              
            />
            <NavLink
              href="https://discord.gg/opalclient"
              label="Discord"
              isActive={discord}
              external
            />
            <NavLink
              href="/"
              label="test"
              isActive={home}
              onClick={homes}
            />
            <NavLink
              href="/purchase"
              label="test"
              isActive={purchase}
              onClick={purchases}
            />
          </nav>
        </div>
        <div className="hidden sm:flex top-3.5 sm:absolute" style={{ right: 'clamp(1rem, 4vw + 0.5rem, 8rem)', gap: 'clamp(0.375rem, 1.5vw + 0.25rem, 1.5rem)' }}>
          <Link href="https://discord.gg/VJnyjEuR" target="_blank" className="p-0 bg-gray-800 rounded-full border-2 border-gray-700 hover:cursor-pointer hover:bg-gray-600 transition-all duration-300">
            <Image
              src={discordIcon}
              alt="Discord icon"
              width={30}
              height={30}
              className="p-1.5"
            />
          </Link>
          <Link
            href="/dashboard"
            target="_blank"
            className="bg-blue-600 font-sans font-normal hidden sm:flex rounded-full hover:bg-blue-500  px-4 transition-all duration-300"
            >
            <Text className="text-white font-sans text-sm p-1 pr-2">Dashboard</Text>
          </Link>
        </div>
      </header>
    </>
  );
};

export default Header;
