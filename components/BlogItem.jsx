import { assets, blog_data } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BlogItem = ({title,description,image,category,id}) => {
  return (
    <div className="max-w-[330px] sm:max-w-[300px] border bg-white hover:shadow-[-7px_7px_0px_#000000] cursor-pointer">
    <Link href={`/blogs/${id}`}><Image src={image} alt="" height={400} width={400} className="border-b border-black"/></Link>
      <p className="ml-5 mt-5 px-1 inline-block bg-black text-white">{category}</p>
      <div className="p-5">
        <h5 className="mb-2 font-medium text-lg tracking-tight text-gray-900"> {title}</h5>
        <p className="mb-3 text-sm tracking-tight text-gray-600">{description}</p>
      <Link href={`/blogs/${id}`} className="flex items-center py-2 font-semibold text-center cursor-pointer">Read More <Image src={assets.arrow} alt="" className="ml-2" width={12}/></Link>
      </div>
    </div>
  );
};

export default BlogItem;
