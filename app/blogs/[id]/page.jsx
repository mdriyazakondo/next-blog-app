"use client";
import { assets, blog_data } from "@/Assets/assets";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const page = () => {
  const [data, setData] = useState(null);
  const params = useParams();

  console.log(data);

  const fetchBlogData = () => {
    for (let i = 0; i < blog_data.length; i++) {
      if (Number(params.id) === blog_data[i].id) {
        setData(blog_data[i]);
        break;
      }
    }
  };

  useEffect(() => {
    fetchBlogData();
  }, []);

  return data ? (
    <>
      <div className="bg-gray-200 py-5 px-5 md:px-12 lg:px-28">
        <div className=" flex items-center justify-between">
          <Link href={"/"}>
            <Image
              src={assets.logo}
              alt=""
              width={180}
              className="w-[130px] sm:w-auto"
            />
          </Link>
          <button className="flex items-center font-medium gap-2 py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black cursor-pointer shadow-[-7px_7px_0px_#000000]">
            Get Start <Image src={assets.arrow} alt="" />
          </button>
        </div>
        <div className="text-center my-24">
          <h1 className="text-2xl sm:text-5xl font-bold max-w-[700px] mx-auto">
            {data.title}
          </h1>
          <Image
            className="mx-auto border border-white rounded-full mt-8"
            src={data.author_img}
            alt=""
            width={60}
            height={60}
          />
          <p className="mt-1 mb-2 text-lg max-w-[740px] mx-auto ">
            {data.author}
          </p>
        </div>
      </div>
      <div className="mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10">
        <Image
          className="border-4 border-white"
          src={data.image}
          alt=""
          width={1280}
          height={720}
        />
        <h1 className="my-8 text-[26px] font-semibold">Introduction:</h1>
        <p>{data.description}</p>
        <h3 className="my-5 text-[18px] font-semibold">
          Step 1 : Self-Reflection and Goal Setting
        </h3>
        <p className="my-3">
          Before you can message your lifeStyle, you must have a clear
          understanding of what you want to achieve . Start by reflection on
          your vlaues, aspirations, and long-tirm goals.
        </p>
        <p className="my-3">
          Before you can message your lifeStyle, you must have a clear
          understanding of what you want to achieve . Start by reflection on
          your vlaues, aspirations, and long-tirm goals.
        </p>
        <h3 className="my-5 text-[18px] font-semibold">
          Step 2 : Self-Reflection and Goal Setting
        </h3>
        <p className="my-3">
          Before you can message your lifeStyle, you must have a clear
          understanding of what you want to achieve . Start by reflection on
          your vlaues, aspirations, and long-tirm goals.
        </p>
        <p className="my-3">
          Before you can message your lifeStyle, you must have a clear
          understanding of what you want to achieve . Start by reflection on
          your vlaues, aspirations, and long-tirm goals.
        </p>
        <h3 className="my-5 text-[18px] font-semibold">
          Step 3 : Self-Reflection and Goal Setting
        </h3>
        <p className="my-3">
          Before you can message your lifeStyle, you must have a clear
          understanding of what you want to achieve . Start by reflection on
          your vlaues, aspirations, and long-tirm goals.
        </p>
        <p className="my-3">
          Before you can message your lifeStyle, you must have a clear
          understanding of what you want to achieve . Start by reflection on
          your vlaues, aspirations, and long-tirm goals.
        </p>
        <h3 className="my-5 text-[18px] font-semibold">Conclusion:</h3>
        <p className="my-3">
          Message style you must have a clear understanding of what you want to
          achieve . Start by reflection on your vlaues, aspirations, and
          long-tirm goals Before you can message your lifeStyle, you must have a
          clear understanding of what you want to achieve . Start by reflection
          on your vlaues, aspirations, and long-tirm goals.
        </p>
        <div className="my-24">
          <p className="text-black font-semibold my-4">
            Sheare the article on social media{" "}
          </p>
          <div className="flex">
            <Image src={assets.facebook_icon} alt="" width={50} />
            <Image src={assets.twitter_icon} alt="" width={50} />
            <Image src={assets.googleplus_icon} alt="" width={50} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  ) : (
    <></>
  );
};

export default page;
