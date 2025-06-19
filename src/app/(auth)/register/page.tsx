import GoogleButton from "@/components/ui/Auth/Button";
import RegisterForm from "@/components/ui/Auth/RegisterForm";
import Link from "next/link";
import React from "react";

const page = async () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-5 rounded-lg shadow-2xl w-96 mx-4 md:mx-0">
        <h1 className="text-[#08B786] text-3xl font-bold mb-6 text-center">
          Register
        </h1>
        <RegisterForm />
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[#08B786] hover:text-green-700 font-medium"
          >
            Login here
          </Link>
        </p>
        <div className="mt-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or register with
              </span>
            </div>
          </div>
          <GoogleButton />
        </div>
      </div>
    </div>
  );
};

export default page;
