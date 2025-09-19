import { assets } from "@/Assets/assets";
import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <div className="flex flex-col justify-around gap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center">
      <Image src={assets.logo_light} alt="" width={120} />
      <p className="text-sm text-white">
        All right reserved. CopyRight ©bloger{" "}
      </p>
      <div className="flex">
        <Image src={assets.facebook_icon}  alt=""/>
        <Image src={assets.twitter_icon}  alt=""/>
        <Image src={assets.googleplus_icon} alt="" />
      </div>
    </div>
  );
};

export default Footer;
