"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Search({ role }: { role?: string }) {
  const params = useParams();
  const [search, setSearch] = useState("");
  const [villages, setVillages] = useState<any[]>([]);
  const [recommendationBar, setRecommendationBar] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const route = useRouter();

  useEffect(() => {
    const fetchVillages = async () => {
      try {
        const response = await fetch(`/api/villages?exclude=${params.name}`);
        const data = await response.json();
        setVillages(data);
      } catch (error) {
        console.error("Error fetching villages:", error);
        setVillages([]);
      }
    };

    fetchVillages();
  }, []);
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const filteredVillages = villages.filter(
    (village: { villageName: string }) => {
      const result = village.villageName
        .toLowerCase()
        .includes(search.toLowerCase());

      if (result) {
        return result;
      }
    }
  );

  const handleSearch = () => {
    if (search.length > 0) {
      const path = search;
      route.push(`/village/${path}`);
    }
  };

  return (
    <>
      <div className="relative bg-white w-full p-3 rounded-xl">
        <input
          type="text"
          className="w-10/12 text-gray-500 outline-none placeholder: font-semibold text-lg"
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
          src={`/assets/Hero/${
            role === "auditor" ? "auditorsearch" : "search"
          }.svg`}
          alt="search"
          width={33}
          height={20}
          className="absolute top-2 right-3 cursor-pointer"
          onClick={handleSearch}
        ></Image>

        {recommendationBar && filteredVillages.length > 0 && (
          <div className="bg-stone-100 h-fit w-11/12 px-4 py-3 rounded-sm absolute mt-5 right-1/2 translate-x-1/2">
            <ul className="flex flex-col gap-2">
              {filteredVillages.map((desa: any, index: number) => (
                <li
                  key={index}
                  className="text-gray-500 font-semibold cursor-pointer hover:text-blue-400"
                  onClick={() => {
                    setSearch(desa.slug);
                    setRecommendationBar(false);
                  }}
                >
                  {desa.villageName}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
