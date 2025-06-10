"use client";
import Image from "next/image";
import CountUp from "react-countup";
import Rupiah from "./Rupiah";

export default function Square({
  title,
  image,
  countEnd,
  hexa,
  onClick,
}: {
  title: string;
  image: string;
  countEnd: any;
  hexa: string;
  onClick?: () => void;
}) {
  return (
    <div
      className="bg-white w-[255px] py-7 px-1 rounded-xl shadow-2xl flex flex-col items-center justify-center cursor-pointer"
      onClick={onClick}
    >
      <Image
        src={`/assets/Hero/${image}.svg`}
        alt="square"
        width={45}
        height={100}
      ></Image>
      <h2 className={`text-${hexa} text-md font-bold text-lg text-center mt-3`}>
        {title}
      </h2>

      {countEnd && (
        <>
          {countEnd > 95 && countEnd < 99 ? (
            <div className="flex items-end space-x-1 mt-5">
              <CountUp
                end={countEnd}
                duration={3}
                separator="."
                className="font-bold text-gray-500 text-3xl"
              />
              <span className="font-bold text-gray-500 text-3xl">%</span>
            </div>
          ) : (
            <div className="flex items-end space-x-1 mt-5">
              {countEnd > 1000 ? (
                <CountUp
                  end={countEnd}
                  duration={3}
                  separator="."
                  className="font-bold text-gray-500 text-3xl"
                />
              ) : (
                <Rupiah>
                  <CountUp
                    end={countEnd}
                    duration={3}
                    separator="."
                    className="font-bold text-gray-500 text-3xl"
                  />
                </Rupiah>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
