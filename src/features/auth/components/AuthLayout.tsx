import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      
      {/* Left Side - Branding */}
      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold">Welcome Back</h1>
          <p className="mt-4 text-indigo-100">
            Sign in to continue your modern shopping experience.
          </p>
        </motion.div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
        {children}
      </div>

    </div>
  );
};

export default AuthLayout;