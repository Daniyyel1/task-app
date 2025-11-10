"use client";
import Aos from "aos";
import { SendHorizontal } from "lucide-react";
import "aos/dist/aos.css";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    Aos.init({ duration: 500, easing: "linear" });
  }, []);

  const router = useRouter();

  return (
    <>
      <div
        className=" flex flex-col justify-center items-center mt-50"
        data-aos="zoom-in"
      >
        <h1 className="text-2xl font-medium capitalize">
          please, kindly click the button below to login and manage tasks
        </h1>
        <div className="text-white max-w-[300px] m-auto ">
          <button
            onClick={() => router.push("/login")}
            className="  h-12 w-50 rounded-sm capitalize cursor-pointer bg-[#03cbc1] flex justify-center items-center 
            hover:bg-white
            hover:text-black
             hover:border-2
             hover:shadow-lg
             mt-20
            "
          >
            <SendHorizontal />
          </button>
        </div>
      </div>
    </>
  );
}
