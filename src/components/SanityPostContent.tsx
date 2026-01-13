import { useEffect, useState } from "react";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import { SanityPostProp } from "../utils/interfaces";
import { client } from "../utils/sanity-client";
import Link from "next/link";
import Image from "next/image";
const components: PortableTextComponents = {
  list: {
    bullet: ({ children }) => <ul className="ml-3 p-3">{children}</ul>,
  },
  listItem: {
    bullet: ({ children }) => <li className="p-1 list-disc">{children}</li>,
  },

  block: {
    h5: ({ children }) => (
      <h1 className="text-2xl font-medium py-3 font-neueHaas">{children}</h1>
    ),
  },
  hardBreak: false,
  types: {
    image: ({ value }) => <img src={value.imageUrl} alt={""} />,
    "cloudinary.asset": ({ value }) => (
      <div className="w-full p-5">
        <Image
          height={value.height}
          width={value.width}
          src={value.url}
          alt={value.url}
        />
      </div>
    ),
  },
  marks: {
    strong: ({ children }) => <span className="font-medium ">{children}</span>,
    link: ({ children, value }) => {
      const rel = !value.href.startsWith("/")
        ? "noreferrer noopener"
        : undefined;
      return (
        <Link
          href={value.href}
          rel={rel}
          className="text-[#68A5D9] hover:text-[#7B3E29]"
        >
          {children}
        </Link>
      );
    },
  },
};

export const SanityPostContent = ({ postId }: { postId?: string }) => {
  const [posts, setPosts] = useState<SanityPostProp[]>([]);

  useEffect(() => {
    const getPosts = async () => {
      const res = await client.fetch(
        `*[_type == "post" && _id == "${postId}"]{content, title, _id,author->{name},date}`,
      );
      setPosts(res as SanityPostProp[]);
    };

    if (posts.length < 1) {
      getPosts();
    }
  }, [postId, posts]);

  return (
    <div className="font-neueHaas text-black font-normal text-[21px] leading-[30px] tracking-wider ">
      <PortableText value={posts[0]?.content as any} components={components} />

      {posts[0]?.author?.name ? (
        <p className="uppercase text-[#7B3E29] py-5 text-[18px] font-medium tracking-[2px] leading-[18px]">
          POSTED BY {posts[0]?.author.name}
        </p>
      ) : null}
    </div>
  );
};
