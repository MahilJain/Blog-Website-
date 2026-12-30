import React, { useState } from "react";
import authService from "../appwrite/auth";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";

function Signup() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

    const create = async (data) => {
        setError("")
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const currentUser = await authService.getCurrentUser()
                if (currentUser) {
                    dispatch(login({ userData: currentUser }))
                    navigate('/')
                }
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className="flex items-center justify-center">
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border-black/10`}>

                <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-[100px]">
                        <Logo width="100%" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create your account</h2>
                <p className="mt-2 text-center text-base text-black/60">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
                {error && <p className="form-submit-error" role="alert">{error}</p>}

                <form onSubmit={handleSubmit(create)}>
                    <div className="space-y-5">
                        <Input
                            label="Full Name: "
                            placeholder="Enter your full name"
                            autoComplete="name"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "signup-name-error" : undefined}
                            {...register("name", {
                                required: "Enter your name.",
                            })}
                        />
                        {errors.name && <p id="signup-name-error" className="form-field-error" role="alert">{errors.name.message}</p>}

                        <Input
                            label="Email: "
                            placeholder="Enter your email"
                            type="email"
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "signup-email-error" : undefined}
                            {...register("email", {
                                required: "Enter your email address.",
                                validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
                                    "Enter a valid email address.",
                            })}
                        />
                        {errors.email && <p id="signup-email-error" className="form-field-error" role="alert">{errors.email.message}</p>}
                        <Input
                            label="Password: "
                            type="password"
                            placeholder="Enter your password"
                            autoComplete="new-password"
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={errors.password ? "signup-password-error" : undefined}
                            {...register("password", {
                                required: "Choose a password.",
                                minLength: { value: 8, message: "Use at least 8 characters." },
                            })}
                        />
                        {errors.password && <p id="signup-password-error" className="form-field-error" role="alert">{errors.password.message}</p>}
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? "Creating account..." : "Create Account"}
                        </Button>
                    </div>

                </form>

            </div>
        </div>
    )

}

export default Signup;