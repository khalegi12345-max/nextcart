import { useState } from "react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";
import { useAuthStore } from "@/services/useAuthStore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

interface FormData {
  email: string;
  password: string;
}

const AuthPage = () => {
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);

      await login(data.email, data.password);

      toast.success("Welcome back 🚀");
      navigate("/profile");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Login failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      
      {/* Left Section */}
      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold">NextCart</h1>
          <p className="mt-6 text-indigo-100">
            Modern authentication experience.
          </p>
        </motion.div>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Sign In
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2 mb-6">
            Welcome back, please login to continue.
          </p>

          {/* Google Button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-gray-300 dark:border-gray-600 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            onClick={() => toast("Google login coming soon 😎")}
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600" />
            <span className="text-sm text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600" />
          </div>

          {/* Email Login */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <FloatingInput
              label="Email"
              type="email"
              register={register("email", { required: true })}
            />

            <FloatingInput
              label="Password"
              type="password"
              register={register("password", { required: true })}
            />

            <button
              type="submit"
              disabled={loading || isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition disabled:opacity-60"
            >
              {loading || isLoading ? "Signing in..." : "Login"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;

/* ✅ Floating Input */
interface FloatingProps {
  label: string;
  type?: string;
  register: any;
}

const FloatingInput = ({
  label,
  type = "text",
  register,
}: FloatingProps) => {
  return (
    <div className="relative">
      <input
        {...register}
        type={type}
        placeholder=" "
        className="peer w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
      <label className="absolute left-4 top-3 text-gray-500 dark:text-gray-400 text-sm transition-all
        peer-placeholder-shown:top-3
        peer-placeholder-shown:text-base
        peer-focus:-top-2
        peer-focus:text-sm
        peer-focus:text-indigo-600
        -top-2 bg-white dark:bg-gray-800 px-1 rounded">
        {label}
      </label>
    </div>
  );
};