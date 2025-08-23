import React, { useState } from "react";
import authService from "../appwrite/auth";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input, Logo } from "./index";
import { useForm } from "react-hook-form";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();

  const create = async (data) => {
    setError("");
    try {
      const userData = await authService.createAccount(data);
      if (userData) {
        // Navigate to the login page with a success message
        navigate("/login", {
          state: { message: "Account created successfully! Please log in." },
        });
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <section className="flex items-center justify-center py-8 lg:py-12">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-2xl shadow-2xl bg-white">
        <div className="w-full lg:w-1/2 p-8 sm:p-12">
          <div className="mb-6">
            <Logo />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            Create Your Account
          </h2>
          <p className="mt-2 text-base text-gray-600">
            Already have an account?&nbsp;
            <Link
              to="/login"
              className="font-medium text-blue-600 hover:underline"
            >
              Sign In
            </Link>
          </p>
          {error && <p className="text-red-600 mt-6 text-center">{error}</p>}

          <form onSubmit={handleSubmit(create)} className="mt-8">
            <div className="space-y-6">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                {...register("name", { required: true })}
              />
              <Input
                label="Email"
                placeholder="Enter your email"
                type="email"
                {...register("email", {
                  required: true,
                  validate: {
                    pattern: (value) =>
                      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(
                        value
                      ) || "Email address must be a valid address",
                  },
                })}
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                {...register("password", { required: true })}
              />
              <Button type="submit" className="w-full py-3">
                Create Account
              </Button>
            </div>
          </form>
        </div>
        <div className="hidden lg:block lg:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="People collaborating"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Signup;
