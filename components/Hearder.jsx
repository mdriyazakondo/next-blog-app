import { assets } from "@/Assets/assets";
import Image from "next/image";
import React from "react";

const Hearder = () => {
  return (
    <div className="py-5 px-5 md:px-12 lg:px-28 ">
      <div className="flex justify-between items-center ">
        <Image
          src={assets.logo}
          width={180}
          alt=""
          className="w-[130px] sm:w-auto"
        />
        <button className="flex items-center font-medium gap-2 py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black cursor-pointer shadow-[-7px_7px_0px_#000000]">
          Get Start <Image src={assets.arrow} alt="" />
        </button>
      </div>
      <div className="text-center my-8">
        <h1 className="text-3xl sm:text-5xl font-medium">Latest Blogs</h1>
        <p className="mt-20 max-w-[750px] m-auto text-xs sm:text-base">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum, quasi
          deserunt consequatur sapiente dolorem soluta iste nisi eius autem
          nobis maiores perspiciatis ut eveniet earum. !
        </p>
        <form
          className="flex justify-between max-w-[500px] scale-75 sm:scale-100 border mx-auto mt-10  border-black shadow-[-7px_7px_0px_#000000]"
          action=""
        >
          <input
            type="email"
            name=""
            id=""
            placeholder="Enter Email"
            className="px-4 outline-none w-full"
          />
          <button type="submit" className="border-l border-black py-4 px-4 sm:px-8 active:bg-gray-600 active:text-white cursor-pointer">
            Subcribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default Hearder;
