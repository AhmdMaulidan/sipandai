"use client";

import { villages } from "@/services/village";
import { toPathName } from "@/utils/pathname";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

export default function Search() {
  const [search, setSearch] = useState("");
  const [recommendationBar, setRecommendationBar] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const route = useRouter();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const filteredVillages = villages.filter((village) => {
    const result = village.toLowerCase().includes(search.toLowerCase());

    if (result) {
      return result;
    }
  });

  const handleSearch = () => {
    if (search.length > 0) {
      const path = toPathName(search);
      route.push(`/village/${path}`);
    }
  };

  return (
    <>
      <div className="flex justify-center relative">
        <div className="relative bg-white w-[38%] p-3 rounded-xl">
          <input
            type="text"
            className="w-full text-gray-500 outline-none placeholder: font-semibold"
            value={search}
            onChange={handleInput}
            onFocus={() => setRecommendationBar(true)}
            onBlur={() => setTimeout(() => setRecommendationBar(false), 200)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && search.length > 0) {
                route.push(`/village/${search}`);
              }
            }}
            placeholder="Cari Desa ..."
            ref={ref}
          />
          <Image
            src="/assets/Hero/search.svg"
            alt="search"
            width={33}
            height={20}
            className="absolute top-2 right-3 cursor-pointer"
            onClick={handleSearch}
          ></Image>
        </div>

        {recommendationBar && filteredVillages.length > 0 && (
          <div className="bg-stone-100 h-fit w-[38%] px-4 py-3 rounded-sm absolute mt-14 right-1/2 translate-x-1/2">
            <ul className="flex flex-col gap-2">
              {filteredVillages.map((desa, index) => (
                <li
                  key={index}
                  className="text-gray-500 font-semibold cursor-pointer hover:text-blue-400"
                  onClick={() => {
                    setSearch(desa);
                    setRecommendationBar(false);
                  }}
                >
                  {desa}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
