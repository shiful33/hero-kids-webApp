import React from "react";
import Logo from "./Logo";
import NavLinks from "../buttons/NavLinks";
import Link from "next/link";
import { BsCart4 } from "react-icons/bs";

const NavBar = () => {
 
    const nav = (
        <>
         <li>
            <NavLinks href={"/"} >Home</NavLinks>
         </li>
         <li>
            <NavLinks href={"/products"} >Products</NavLinks>
         </li>
         <li>
            <NavLinks href={"/blog"} >Blog</NavLinks>
         </li>
         <li>
            <NavLinks href={"/contact"} >Contact</NavLinks>
         </li>
        </>
    )
    
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="p-2 mt-3 shadow menu menu-sm dropdown-content bg-base-100 rounded-box z-1 w-52"
          >
            {nav}
          </ul>
        </div>
        <Logo />
      </div>
      <div className="hidden navbar-center lg:flex">
        <ul className="px-1 menu menu-horizontal">
         {nav}
        </ul>
      </div>
      <div className="space-x-4 navbar-end">
        <Link href={"cart"} className="text-2xl text-primary" >
          <BsCart4 />
        </Link>
        <Link href={"/login"}><button className="btn btn-primary btn-outline">Login</button></Link>
      </div>
    </div>
  );
};

export default NavBar;
