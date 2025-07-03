import React from "react";
import Link from "next/link";
import LoginForm from "@/components/ui/Auth/LoginForm";
import GoogleButton from "@/components/ui/Auth/Button";

const page = async () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-5 rounded-lg w-96 shadow-2xl mx-4 md:mx-0">
        <h1 className="text-[#08B786] text-3xl font-bold mb-6 text-center">
          Login
        </h1>
        <LoginForm />
        <p className="mt-4 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-[#08B786] hover:text-green-700 font-medium"
          >
            Register here
          </Link>
        </p>

        <div className="mt-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or continue with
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
