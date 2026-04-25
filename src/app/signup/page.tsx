"use client";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, ArrowRight, ArrowLeft, Palette, Camera, Monitor, Box, Video, PenTool, KeyRound, AlertCircle, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import React from "react";
import { requestSignupOTP, registerUser, checkEmailExists } from "@/actions/auth";

const roles = [
    { id: "artist", label: "Artist", icon: Palette, color: "text-pink-500" },
    { id: "photographer", label: "Photographer", icon: Camera, color: "text-blue-500" },
    { id: "designer", label: "UI/UX Designer", icon: Monitor, color: "text-purple-500" },
    { id: "3d-artist", label: "3D Artist", icon: Box, color: "text-yellow-500" },
    { id: "editor", label: "Video Editor", icon: Video, color: "text-red-500" },
    { id: "illustrator", label: "Illustrator", icon: PenTool, color: "text-green-500" },
];

export default function SignupPage() {
    const [step, setStep] = useState(1);
    const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        otp: ""
    });
    const [isPending, startTransition] = React.useTransition();
    const [error, setError] = useState<string | null>(null);
    
    // New state for inline email validation
    const [emailError, setEmailError] = useState<string | null>(null);
    const [isCheckingEmail, setIsCheckingEmail] = useState(false);
    const [emailValid, setEmailValid] = useState(false);

    useEffect(() => {
        const checkEmail = async () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!formData.email || !emailRegex.test(formData.email)) {
                setEmailError(null);
                setEmailValid(false);
                setIsCheckingEmail(false);
                return;
            }

            setIsCheckingEmail(true);
            try {
                const exists = await checkEmailExists(formData.email);
                if (exists) {
                    setEmailError("User already exists with this email address");
                    setEmailValid(false);
                } else {
                    setEmailError(null);
                    setEmailValid(true);
                }
            } catch (err) {
                console.error("Failed to check email:", err);
            } finally {
                setIsCheckingEmail(false);
            }
        };

        const debounceTimer = setTimeout(() => {
            checkEmail();
        }, 600); // 600ms debounce

        return () => clearTimeout(debounceTimer);
    }, [formData.email]);

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleRole = (roleId: string) => {
        setSelectedRoles(prev =>
            prev.includes(roleId)
                ? prev.filter(id => id !== roleId)
                : [...prev, roleId]
        );
    };

    const handleSignupRequest = () => {
        if (selectedRoles.length === 0) return;
        setError(null);

        const data = new FormData();
        data.append("email", formData.email);

        startTransition(async () => {
            const result = await requestSignupOTP(data);
            if (result?.error) {
                setError(result.error);
            } else {
                setStep(3); // Move to OTP verification step
            }
        });
    };

    const handleVerifyAndComplete = () => {
        if (!formData.otp) return;
        setError(null);

        const data = new FormData();
        data.append("firstName", formData.firstName);
        data.append("lastName", formData.lastName);
        data.append("email", formData.email);
        data.append("password", formData.password);
        data.append("roles", selectedRoles.join(","));
        data.append("otp", formData.otp);

        startTransition(async () => {
            const result = await registerUser(data);
            if (result?.error) {
                setError(result.error);
            }
        });
    };

    return (
        <AuthLayout>
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="glass-strong border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] w-full max-w-lg mx-auto">
                            <CardHeader className="text-center space-y-2 pb-2">
                                <CardTitle className="text-2xl font-bold tracking-tight">Create Account</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Join the community of top-tier creatives.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-6">
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            type="text"
                                            placeholder="First Name"
                                            className="bg-white/5 border-white/10 focus:border-primary/50 text-white placeholder:text-gray-600 h-11"
                                            value={formData.firstName}
                                            onChange={(e) => updateField("firstName", e.target.value)}
                                        />
                                        <Input
                                            type="text"
                                            placeholder="Last Name"
                                            className="bg-white/5 border-white/10 focus:border-primary/50 text-white placeholder:text-gray-600 h-11"
                                            value={formData.lastName}
                                            onChange={(e) => updateField("lastName", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="relative group">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                                            <Input
                                                type="email"
                                                placeholder="Email Address"
                                                className={`pl-10 pr-10 bg-white/5 h-11 text-white placeholder:text-gray-600 transition-colors ${
                                                    emailError 
                                                        ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                                                        : emailValid
                                                            ? 'border-green-500/50 focus:border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.2)]'
                                                            : 'border-white/10 focus:border-primary/50'
                                                }`}
                                                value={formData.email}
                                                onChange={(e) => updateField("email", e.target.value)}
                                            />
                                            {isCheckingEmail && (
                                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                                    <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                                                </div>
                                            )}
                                            {!isCheckingEmail && emailError && (
                                                <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400" />
                                            )}
                                            {!isCheckingEmail && emailValid && (
                                                <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400" />
                                            )}
                                        </div>
                                        <AnimatePresence>
                                            {emailError && (
                                                <motion.p 
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="text-xs text-red-400 pl-1 mt-1 font-medium"
                                                >
                                                    {emailError}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                                        <Input
                                            type="password"
                                            placeholder="Password"
                                            className="pl-10 bg-white/5 border-white/10 focus:border-primary/50 text-white placeholder:text-gray-600 h-11"
                                            value={formData.password}
                                            onChange={(e) => updateField("password", e.target.value)}
                                        />
                                    </div>
                                </div>

                                <Button
                                    className="w-full h-11 font-bold text-md shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    variant="neon"
                                    onClick={() => setStep(2)}
                                    disabled={!!emailError || !formData.email || !formData.password || !formData.firstName}
                                >
                                    Continue <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>

                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-white/10" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-[#0a0a12] px-2 text-gray-500">Or sign up with</span>
                                    </div>
                                </div>

                                <Button variant="outline" className="w-full h-11 border-white/10 hover:bg-white/5 hover:text-white hover:border-white/20 transition-all duration-300 flex items-center gap-2">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                    Google
                                </Button>

                                <div className="text-center text-sm text-gray-400">
                                    Already have an account?{" "}
                                    <Link href="/login" className="text-primary hover:text-white transition-colors font-medium inline-flex items-center gap-1 group">
                                        Sign in <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
                
                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-2xl"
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
                                <CardTitle className="text-2xl font-bold tracking-tight">Choose Your Role</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Select all that apply. This helps us personalize your experience.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                                    {roles.map((role) => {
                                        const isSelected = selectedRoles.includes(role.id);
                                        return (
                                            <div
                                                key={role.id}
                                                onClick={() => toggleRole(role.id)}
                                                className={`cursor-pointer relative group p-4 rounded-xl border transition-all duration-300 ${isSelected
                                                    ? "bg-primary/10 border-primary shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                                                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-primary/50"
                                                    }`}
                                            >
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-colors ${isSelected ? "bg-primary/20 text-primary" : "bg-white/5 text-gray-400 group-hover:text-white"
                                                    }`}>
                                                    <role.icon className="w-5 h-5" />
                                                </div>
                                                <h3 className={`font-medium text-sm ${isSelected ? "text-white" : "text-gray-300 group-hover:text-white"}`}>
                                                    {role.label}
                                                </h3>
                                            </div>
                                        );
                                    })}
                                </div>

                                {error && (
                                    <div className="text-red-500 text-sm text-center mb-4 bg-red-500/10 p-2 rounded border border-red-500/20">
                                        {error}
                                    </div>
                                )}

                                <Button
                                    className="w-full h-11 font-bold text-md shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    variant="neon"
                                    disabled={selectedRoles.length === 0 || isPending}
                                    onClick={handleSignupRequest}
                                >
                                    {isPending ? "Sending OTP..." : "Get Code"}
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-lg mx-auto"
                    >
                        <Card className="glass-strong border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                            <CardHeader className="text-center space-y-2 pb-2 relative">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="absolute left-6 top-6 text-gray-400 hover:text-white"
                                    onClick={() => setStep(2)}
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                                </Button>
                                <CardTitle className="text-2xl font-bold tracking-tight">Verify Your Email</CardTitle>
                                <CardDescription className="text-gray-400">
                                    We sent a 6-digit verification code to <span className="text-white">{formData.email}</span>
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-6">
                                <div className="relative group">
                                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        type="text"
                                        maxLength={6}
                                        placeholder="000000"
                                        className="pl-10 text-center tracking-[1em] text-xl font-bold bg-white/5 border-white/10 focus:border-primary/50 text-white placeholder:text-gray-600 h-14"
                                        value={formData.otp}
                                        onChange={(e) => updateField("otp", e.target.value)}
                                    />
                                </div>

                                {error && (
                                    <div className="text-red-500 text-sm text-center mb-4 bg-red-500/10 p-2 rounded border border-red-500/20">
                                        {error}
                                    </div>
                                )}

                                <Button
                                    className="w-full h-11 font-bold text-md shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    variant="neon"
                                    disabled={formData.otp.length !== 6 || isPending}
                                    onClick={handleVerifyAndComplete}
                                >
                                    {isPending ? "Verifying..." : "Verify & Create Account"}
                                </Button>
                                
                                <div className="text-center text-sm text-gray-400">
                                    Didn't receive the code?{" "}
                                    <button 
                                        type="button" 
                                        className="text-primary hover:text-white transition-colors font-medium"
                                        onClick={handleSignupRequest}
                                        disabled={isPending}
                                    >
                                        Resend
                                    </button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </AuthLayout>
    );
}
