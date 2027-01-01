
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type LoginFormData,
} from "@/schemas/loginSchema";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(data.phone);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F1EDE5] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-3 text-center text-2xl font-bold text-[#29251F]">
          Welcome Back
        </h1>

        <p className="mb-8 text-center text-sm text-gray-500">
          Enter your phone number to continue
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-[#29251F]"
          >
            Phone Number
          </label>

          <input
            id="phone"
            type="tel"
            placeholder="09123456789"
            {...register("phone")}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#29251F]"
          />

          {errors.phone?.message && (
            <p className="mt-2 text-sm text-red-500">
              {errors.phone.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full rounded-lg bg-[#29251F] py-3 text-white transition hover:bg-[#494238] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Please wait..." : "Continue"}
          </button>
        </form>
      </div>
    </main>
  );
}
