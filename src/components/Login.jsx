



import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { login as authLogin } from '../store/authSlice';
import { Button, Input, Logo } from './index';
import { useDispatch } from 'react-redux';
import authService from "../appwrite/auth";
import { useForm } from "react-hook-form";

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();
    const { register, handleSubmit } = useForm();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState(location.state?.message || "");

    const login = async (data) => {
        setError("");
        setSuccessMessage(""); // Clear success message on new login attempt
        setLoading(true);
        try {
            const userData = await authService.login(data);
            if (userData) {
                dispatch(authLogin(userData));
                navigate("/");
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="flex items-center justify-center py-8 lg:py-12">
            <div className="flex w-full max-w-5xl overflow-hidden rounded-2xl shadow-2xl bg-white">
                <div className="w-full lg:w-1/2 p-8 sm:p-12">
                    <div className="mb-6">
                        <Logo />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Welcome Back!</h2>
                    <p className="mt-2 text-base text-gray-600">
                        Don&apos;t have an account?&nbsp;
                        <Link to="/signup" className="font-medium text-blue-600 hover:underline">
                            Sign Up
                        </Link>
                    </p>
                    {error && <p className="text-red-600 mt-6 text-center">{error}</p>}
                    {successMessage && <p className="text-green-600 mt-6 text-center">{successMessage}</p>}
                    <form onSubmit={handleSubmit(login)} className='mt-8'>
                        <div className='space-y-6'>
                            <Input
                                label="Email"
                                placeholder="Enter your email"
                                type="email"
                                {...register("email", {
                                    required: true,
                                    validate: {
                                        pattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                            "Email address must be a valid address",
                                    }
                                })}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="Enter your password"
                                {...register("password", { required: true })}
                            />
                            <Button type="submit" className="w-full py-3" disabled={loading}>
                                {loading ? "Signing In..." : "Sign in"}
                            </Button>
                        </div>
                    </form>
                </div>
                <div className="hidden lg:block lg:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                        alt="Creative workspace"
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}

export default Login;