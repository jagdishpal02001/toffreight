"use client";

import Image from "next/image";
import Link from "next/link";
import Facebook from "@mui/icons-material/Facebook";
import Twitter from "@mui/icons-material/Twitter";
import Youtube from "@mui/icons-material/YouTube";
import Linkedin from "@mui/icons-material/LinkedIn";
import Instagram from "@mui/icons-material/Instagram";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import AppleIcon from "@mui/icons-material/Apple";

export default function Footer() {
  return (
    <footer className="bg-black px-6 py-8 text-white md:px-12 lg:px-16">
      {/* Disclaimer */}
      <div className="mb-12 flex justify-between text-sm">
        <p>
          *Toffreight is a licensed freight broker and is not a motor carrier.
        </p>
      </div>

      {/* Logo */}
      <div className="mb-12">
        <Link href="/" className="text-2xl font-light">
          <Image width={120} height={44} src={"/Logo.svg"} alt="Logo" />
        </Link>
      </div>

      {/* Navigation Grid */}
      <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Solutions */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Solutions</h3>
          <ul className="space-y-3 ps-0 font-thin">
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                AI-Powered Logistics Applications
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Custom Transportation Services
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Extensive Freight Carrier Network
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Supply Chain Strategy Consulting
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Innovative Carrier Solutions for Businesses
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Resources</h3>
          <ul className="space-y-3 ps-0 font-thin">
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Additional Resources
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Blog
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Events and webinars
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Instant Freight Quote
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Company</h3>
          <ul className="space-y-3 ps-0 font-thin">
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                About Us
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Careers
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Sustainability
              </Link>
            </li>
            <li>
              <Link href="#" className="text-link hover:text-link-hover">
                Global Newsroom
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Social and App Links */}
      <div className="flex flex-col items-start justify-between border-t border-gray-800 pt-8 md:flex-row md:items-center">
        <div className="mb-6 flex space-x-6 md:mb-0">
          <Link href="#" className="text-link hover:text-link-hover">
            <Facebook className="h-6 w-6" />
          </Link>
          <Link href="#" className="text-link hover:text-link-hover">
            <Twitter className="h-6 w-6" />
          </Link>
          <Link href="#" className="text-link hover:text-link-hover">
            <Youtube className="h-6 w-6" />
          </Link>
          <Link href="#" className="text-link hover:text-link-hover">
            <Linkedin className="h-6 w-6" />
          </Link>
          <Link href="#" className="text-link hover:text-link-hover">
            <Instagram className="h-6 w-6" />
          </Link>
        </div>
        <div className="flex space-x-4">
          <Link className={"text-link hover:text-link-hover"} href="#">
            <SportsEsportsIcon />
          </Link>
          <Link className={"text-link hover:text-link-hover"} href="#">
            <AppleIcon />
          </Link>
        </div>
      </div>

      {/* Legal Links */}
      <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-400">
        <span>© 2025 Toffreight</span>
        <Link href="#" className="text-link hover:text-link-hover">
          Privacy
        </Link>
        <Link href="#" className="text-link hover:text-link-hover">
          Candidate Privacy Notice
        </Link>
        <Link href="#" className="text-link hover:text-link-hover">
          Privacy
        </Link>
        <Link href="#" className="text-link hover:text-link-hover">
          TOFF Freight Terms of Use
        </Link>
        <Link href="#" className="text-link hover:text-link-hover">
          Supply Chain & Logistics Terms (A-Z)
        </Link>
        <Link href="#" className="text-link hover:text-link-hover">
          Cookies Settings
        </Link>
      </div>

      {/* Finder Button */}
      {/* <button className="mt-8 rounded-md bg-gray-800 px-4 py-2 text-white hover:bg-gray-700">
        Finder
      </button> */}
    </footer>
  );
}
