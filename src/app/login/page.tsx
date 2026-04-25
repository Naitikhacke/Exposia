"use client";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, ArrowRight, KeyRound, ArrowLeft, EyeOff, Eye, Sparkles } from "lucide-react";
import { useState, useRef } from "react";
import React from "react";
import { loginUser, verifyLoginOTP } from "@/actions/auth";

export default function LoginPage() {
    const [step, setStep] = useState(1);
    const [isPending, startTransition] = React.useTransition();
    const [error, setError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        otp: ""
    });

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const handleLogin = () => {
        setError(null);
        const data = new FormData();
        data.append("email", formData.email);
        data.append("password", formData.password);

        startTransition(async () => {
            const result = await loginUser(data);
            if (result?.error) {
                setError(result.error);
            } else if (result?.requireOtp) {
                setStep(2);
            }
        });
    };

    const handleVerifyOtp = () => {
        if (!formData.otp) return;
        setError(null);
        const data = new FormData();
        data.append("email", formData.email);
        data.append("otp", formData.otp);

        startTransition(async () => {
            const result = await verifyLoginOTP(data);
            if (result?.error) {
                setError(result.error);
            }
        });
    };

    return (
        <AuthLayout className="max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12 w-full items-center">
                
                {/* Left Side: Creative Visual Showcase */}
                <div className="hidden lg:flex flex-col justify-center space-y-8 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative z-10 space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium backdrop-blur-md">
                            <Sparkles className="w-4 h-4" />
                            Welcome Back to Creators
                        </div>
                        
                        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 leading-tight">
                            Your Canvas <br /> Awaits You.
                        </h1>
                        
                        <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                            Sign in to continue exploring top-tier portfolios, interacting with global creatives, and showcasing your best work to the world.
                        </p>
                        
                        <div className="pt-8 flex items-center gap-6">
                            <div className="flex -space-x-4">
                                {[...Array(4)].map((_, i) => (
                                    <div key={i} className={`w-12 h-12 rounded-full border-2 border-black overflow-hidden bg-gradient-to-br ${
                                        ["from-pink-500 to-rose-500", "from-blue-500 to-cyan-500", "from-purple-500 to-indigo-500", "from-amber-500 to-orange-500"][i]
                                    }`}>
                                        <div className="w-full h-full bg-black/20" />
                                    </div>
                                ))}
                                <div className="w-12 h-12 rounded-full border-2 border-black bg-white/10 backdrop-blur-md flex items-center justify-center text-xs font-bold text-white">
                                    +10k
                                </div>
                            </div>
                            <div className="text-sm font-medium text-gray-300">
                                Creatives<br/>Active Now
                            </div>
                        </div>
                    </motion.div>

                    {/* Abstract Floating Elements */}
                    <motion.div 
                        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-2xl blur-3xl"
                    />
                    <motion.div 
                        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} 
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"
                    />
                </div>

                {/* Right Side: Interactive Form */}
                <div className="w-full max-w-md mx-auto">
                    <AnimatePresence mode="wait">
                        {step === 1 ? (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card 
                                    ref={cardRef}
                                    onMouseMove={handleMouseMove}
                                    className="glass-strong border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden group"
                                >
                                    {/* Spotlight Hover Effect */}
                                    <div 
                                        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
                                        style={{
                                            background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 240, 255, 0.1), transparent 40%)`,
                                        }}
                                    />

                                    <CardHeader className="text-center space-y-2 pb-2 relative z-10">
                                        <CardTitle className="text-2xl font-bold tracking-tight">Sign In</CardTitle>
                                        <CardDescription className="text-gray-400">
                                            Access your dashboard to continue.
                                        </CardDescription>
                                    </CardHeader>
                                    
                                    <CardContent className="space-y-6 pt-6 relative z-10">
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <div className="relative group/input">
                                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within/input:text-primary transition-colors z-10" />
                                                    <Input
                                                        type="email"
                                                        placeholder="Email Address"
                                                        className="pl-10 bg-white/5 border-white/10 focus:border-primary/50 text-white placeholder:text-gray-600 h-11 transition-all duration-300 hover:bg-white/10"
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="relative group/input">
                                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within/input:text-primary transition-colors z-10" />
                                                    <Input
                                                        type={showPassword ? "text" : "password"}
                                                        placeholder="Password"
                                                        className="pl-10 pr-10 bg-white/5 border-white/10 focus:border-primary/50 text-white placeholder:text-gray-600 h-11 transition-all duration-300 hover:bg-white/10"
                                                        value={formData.password}
                                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                        onKeyDown={(e) => { if (e.key === 'Enter') handleLogin(); }}
                                                    />
                                                    <button 
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors z-10"
                                                    >
                                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                    </button>
                                                </div>
                                                <div className="flex justify-end">
                                                    <Link href="#" className="text-xs text-primary hover:text-white transition-colors">
                                                        Forgot password?
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>

                                        {error && (
                                            <motion.div 
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="text-red-400 text-sm text-center mb-4 bg-red-500/10 p-2.5 rounded-md border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.15)]"
                                            >
                                                {error}
                                            </motion.div>
                                        )}

                                        <Button
                                            className="w-full h-11 font-bold text-md shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300"
                                            variant="neon"
                                            onClick={handleLogin}
                                            disabled={isPending || !formData.email || !formData.password}
                                        >
                                            {isPending ? "Authenticating..." : "Sign In"}
                                        </Button>

                                        <div className="relative">
                                            <div className="absolute inset-0 flex items-center">
                                                <span className="w-full border-t border-white/10" />
                                            </div>
                                            <div className="relative flex justify-center text-xs uppercase">
                                                <span className="bg-[#0a0a12] px-2 text-gray-500">Or continue with</span>
                                            </div>
                                        </div>

                                        <Button variant="outline" className="w-full h-11 border-white/10 hover:bg-white/5 hover:text-white hover:border-white/20 transition-all duration-300 flex items-center gap-2 group/google">
                                            <svg className="w-5 h-5 group-hover/google:scale-110 transition-transform" viewBox="0 0 24 24">
                                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                            </svg>
                                            Google
                                        </Button>

                                        <div className="text-center text-sm text-gray-400">
                                            Don't have an account?{" "}
                                            <Link href="/signup" className="text-primary hover:text-white transition-colors font-medium inline-flex items-center gap-1 group/link">
                                                Sign up <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card className="glass-strong border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                                    <CardHeader className="text-center space-y-2 pb-2 relative">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="absolute left-6 top-6 text-gray-400 hover:text-white"
                                            onClick={() => setStep(1)}
                                        >
                                            <ArrowLeft className="w-4 h-4 mr-2" /> Back
                                        </Button>
                                        <CardTitle className="text-2xl font-bold tracking-tight">Two-Step Verification</CardTitle>
                                        <CardDescription className="text-gray-400">
                                            Please enter the 6-digit code sent to <br/><span className="text-white font-medium">{formData.email}</span>
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="pt-6 space-y-6">
                                        <div className="relative group/input">
                                            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within/input:text-primary transition-colors" />
                                            <Input
                                                type="text"
                                                maxLength={6}
                                                placeholder="000000"
                                                className="pl-12 text-center tracking-[0.75em] text-2xl font-black bg-white/5 border-white/10 focus:border-primary/50 text-white placeholder:text-gray-600 h-16 transition-all duration-300 hover:bg-white/10"
                                                value={formData.otp}
                                                onChange={(e) => setFormData({ ...formData, otp: e.target.value.replace(/[^0-9]/g, '') })}
                                                onKeyDown={(e) => { if (e.key === 'Enter') handleVerifyOtp(); }}
                                            />
                                        </div>

                                        {error && (
                                            <motion.div 
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="text-red-400 text-sm text-center mb-4 bg-red-500/10 p-2.5 rounded-md border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.15)]"
                                            >
                                                {error}
                                            </motion.div>
                                        )}

                                        <Button
                                            className="w-full h-11 font-bold text-md shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                            variant="neon"
                                            disabled={formData.otp.length !== 6 || isPending}
                                            onClick={handleVerifyOtp}
                                        >
                                            {isPending ? "Verifying..." : "Verify & Sign In"}
                                        </Button>
                                        
                                        <div className="text-center text-sm text-gray-400">
                                            Didn't receive the code?{" "}
                                            <button 
                                                type="button" 
                                                className="text-primary hover:text-white transition-colors font-medium hover:underline"
                                                onClick={handleLogin}
                                                disabled={isPending}
                                            >
                                                Resend Code
                                            </button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </AuthLayout>
    );
}
