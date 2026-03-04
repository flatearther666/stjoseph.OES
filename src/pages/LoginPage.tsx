import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth, UserRole } from '../context/AuthContext';
import { UserIcon, LockIcon, ArrowRightIcon } from 'lucide-react';
interface LoginPageProps {
  onSwitchToSignup: () => void;
}
export function LoginPage({ onSwitchToSignup }: LoginPageProps) {
  const { login } = useAuth();
  const [role, setRole] = useState<UserRole>('parent');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Mock login logic
      const name = role === 'admin' ? 'Admin User' : 'Parent User';
      login(email, role, name);
      setIsLoading(false);
    }, 1000);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFBEB] p-4">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="bg-[#FBCFE8] p-8 text-center">
          <motion.div
            initial={{
              scale: 0
            }}
            animate={{
              scale: 1
            }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 20
            }}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-md">

            ☀️
          </motion.div>
          <h1 className="text-2xl font-bold text-gray-800">
            St. Joseph Daycare
          </h1>
          <p className="text-gray-600 font-medium">Welcome Back!</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selector */}
            <div className="bg-gray-100 p-1 rounded-xl flex">
              <button
                type="button"
                onClick={() => setRole('parent')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${role === 'parent' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>

                Parent/Guardian
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${role === 'admin' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>

                Instructor/Admin
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Email or Username
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-[#BAE6FD] focus:outline-none transition-colors"
                    placeholder={
                    role === 'parent' ?
                    'parent@example.com' :
                    'admin@stjoseph.edu'
                    } />

                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-[#BAE6FD] focus:outline-none transition-colors"
                    placeholder="••••••••" />

                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FBCFE8] hover:bg-[#F9A8D4] text-gray-800 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">

              {isLoading ?
              <span className="w-5 h-5 border-2 border-gray-800 border-t-transparent rounded-full animate-spin" /> :

              <>
                  Sign In <ArrowRightIcon className="w-5 h-5" />
                </>
              }
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Don't have an account?{' '}
              <button
                onClick={onSwitchToSignup}
                className="text-[#3B82F6] font-bold hover:underline">

                Sign up here
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>);

}