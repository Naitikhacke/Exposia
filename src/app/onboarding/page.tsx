"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Check, Plus, Trash2, Sparkles, Briefcase, GraduationCap, Target } from "lucide-react";
import { completeOnboarding } from "@/actions/onboarding";

const steps = [
    { id: 1, title: "Who are you?", desc: "Let's start with your creative identity." },
    { id: 2, title: "Your Skills", desc: "What are your superpowers?" },
    { id: 3, title: "Showcase Work", desc: "Add a project you're proud of." },
    { id: 4, title: "Experience", desc: "Briefly mention your background." },
    { id: 5, title: "Portfolio Vibe", desc: "How should your portfolio feel?" },
];

export default function OnboardingPage() {
    const [step, setStep] = useState(1);
    const [isPending, startTransition] = useTransition();
    const [isGenerating, setIsGenerating] = useState(false);

    const [data, setData] = useState({
        role: "", // Selected in signup, but we can confirm or refine here
        field: "",
        skills: [] as string[],
        projects: [] as { title: string; description: string }[],
        experience: "",
        tone: "",
        goal: "Clients",
    });

    const [currentSkill, setCurrentSkill] = useState("");
    const [currentProject, setCurrentProject] = useState({ title: "", description: "" });

    const handleNext = () => {
        if (step < 5) setStep(step + 1);
        else handleFinish();
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const [error, setError] = useState<string | null>(null);

    const handleFinish = () => {
        setIsGenerating(true);
        setError(null);
        startTransition(async () => {
            const result = await completeOnboarding({
                role: data.role,
                field: data.field,
                skills: data.skills,
                projects: data.projects,
                experience: data.experience,
                tone: data.tone,
                goal: data.goal,
            });

            if (result?.error) {
                console.error("Onboarding failed:", result.error);
                setError(result.error);
                setIsGenerating(false);
            }
        });
    };

    const addSkill = () => {
        if (currentSkill && !data.skills.includes(currentSkill)) {
            setData({ ...data, skills: [...data.skills, currentSkill] });
            setCurrentSkill("");
        }
    };

    const addProject = () => {
        if (currentProject.title && currentProject.description) {
            setData({
                ...data,
                projects: [...data.projects, currentProject],
            });
            setCurrentProject({ title: "", description: "" });
        }
    };

    const removeProject = (index: number) => {
        const newProjects = [...data.projects];
        newProjects.splice(index, 1);
        setData({ ...data, projects: newProjects });
    };

    if (isGenerating) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center p-6 space-y-8">
                <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto text-primary w-8 h-8 animate-pulse" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-white">Generating Portfolio...</h2>
                    <p className="text-gray-400">Crafting your bio, organizing projects, and applying styles.</p>
                    {error && (
                        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500">
                            Error: {error}. <button onClick={() => setIsGenerating(false)} className="underline hover:text-white">Try Again</button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-foreground flex flex-col">
            {/* Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
                <motion.div
                    className="h-full bg-primary shadow-[0_0_10px_#00f0ff]"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(step / 5) * 100}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 w-full max-w-2xl space-y-8">
                    <div className="text-center space-y-2">
                        <motion.h1
                            key={step}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl font-bold tracking-tight text-white"
                        >
                            {steps[step - 1].title}
                        </motion.h1>
                        <p className="text-gray-400">{steps[step - 1].desc}</p>
                    </div>

                    <Card className="glass-strong border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden">
                        <CardContent className="p-8 min-h-[400px] flex flex-col">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-1 flex flex-col gap-6"
                                >
                                    {/* STEP 1: IDENTITY */}
                                    {step === 1 && (
                                        <div className="space-y-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-gray-300">Target Field / Domain</label>
                                                <Input
                                                    placeholder="e.g. UX Design, Concept Art, Fashion Photography"
                                                    value={data.field}
                                                    onChange={(e) => setData({ ...data, field: e.target.value })}
                                                    className="h-12 text-lg bg-white/5 border-white/10 focus:border-primary/50"
                                                    autoFocus
                                                />
                                            </div>
                                            <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-400">
                                                <p>💡 This will be used as your main headline.</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* STEP 2: SKILLS */}
                                    {step === 2 && (
                                        <div className="space-y-6">
                                            <div className="flex gap-2">
                                                <Input
                                                    placeholder="Add a skill (e.g. Figma, Blender)"
                                                    value={currentSkill}
                                                    onChange={(e) => setCurrentSkill(e.target.value)}
                                                    onKeyDown={(e) => e.key === "Enter" && addSkill()}
                                                    className="h-12 bg-white/5 border-white/10"
                                                    autoFocus
                                                />
                                                <Button onClick={addSkill} variant="secondary" className="h-12 px-6">
                                                    <Plus className="w-5 h-5" />
                                                </Button>
                                            </div>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {["3D Modeling", "Animation", "UI/UX", "Illustration", "Next.js", "React", "Blender", "Figma"].map((suggestedSkill) => (
                                                    <button
                                                        key={suggestedSkill}
                                                        onClick={() => {
                                                            if (!data.skills.includes(suggestedSkill)) {
                                                                setData({ ...data, skills: [...data.skills, suggestedSkill] });
                                                            }
                                                        }}
                                                        className="px-3 py-1.5 rounded-full bg-white/5 text-gray-400 border border-white/10 text-xs hover:bg-white/10 hover:text-white transition-colors"
                                                    >
                                                        + {suggestedSkill}
                                                    </button>
                                                ))}
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {data.skills.map((skill, i) => (
                                                    <span key={i} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm flex items-center gap-2 animate-in fade-in zoom-in duration-200">
                                                        {skill}
                                                        <button onClick={() => {
                                                            const newSkills = [...data.skills];
                                                            newSkills.splice(i, 1);
                                                            setData({ ...data, skills: newSkills });
                                                        }} className="hover:text-white"><Trash2 className="w-3 h-3" /></button>
                                                    </span>
                                                ))}
                                                {data.skills.length === 0 && (
                                                    <span className="text-gray-500 italic text-sm">No skills added yet.</span>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* STEP 3: PROJECTS */}
                                    {step === 3 && (
                                        <div className="space-y-6">
                                            <div className="space-y-4 p-4 rounded-xl bg-white/5 border border-white/10">
                                                <Input
                                                    placeholder="Project Title"
                                                    value={currentProject.title}
                                                    onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                                                    className="bg-black/20 border-white/10"
                                                />
                                                <Textarea
                                                    placeholder="Short Description (1-2 sentences)"
                                                    value={currentProject.description}
                                                    onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })}
                                                    className="bg-black/20 border-white/10 min-h-[80px]"
                                                />
                                                <Button onClick={addProject} variant="outline" className="w-full border-dashed border-white/20 hover:border-primary hover:text-primary">
                                                    <Plus className="w-4 h-4 mr-2" /> Add to Portfolio
                                                </Button>
                                            </div>

                                            <div className="space-y-3 max-h-[200px] overflow-y-auto custom-scrollbar">
                                                {data.projects.map((proj, i) => (
                                                    <div key={i} className="flex justify-between items-start p-3 rounded-lg bg-white/5 border border-white/5">
                                                        <div>
                                                            <h4 className="font-bold text-white text-sm">{proj.title}</h4>
                                                            <p className="text-xs text-gray-400 line-clamp-1">{proj.description}</p>
                                                        </div>
                                                        <button onClick={() => removeProject(i)} className="text-gray-500 hover:text-red-400">
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* STEP 4: EXPERIENCE */}
                                    {step === 4 && (
                                        <div className="space-y-6">
                                            <Textarea
                                                placeholder="Briefly describe your background, education, or key experience..."
                                                value={data.experience}
                                                onChange={(e) => setData({ ...data, experience: e.target.value })}
                                                className="h-40 bg-white/5 border-white/10 text-lg leading-relaxed p-4"
                                                autoFocus
                                            />
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <GraduationCap className="w-4 h-4" />
                                                <span>Optional - you can update this later.</span>
                                            </div>
                                        </div>
                                    )}

                                    {/* STEP 5: PREFERENCES */}
                                    {step === 5 && (
                                        <div className="space-y-8">
                                            <div className="space-y-3">
                                                <label className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Portfolio Vibe</label>
                                                <div className="grid grid-cols-2 gap-3">
                                                    {["Professional", "Modern", "Minimal", "Bold"].map((tone) => (
                                                        <button
                                                            key={tone}
                                                            onClick={() => setData({ ...data, tone })}
                                                            className={`p-4 rounded-xl border text-left transition-all ${data.tone === tone
                                                                ? "bg-primary/20 border-primary text-white"
                                                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                                                                }`}
                                                        >
                                                            {tone}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <label className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Primary Goal</label>
                                                <div className="flex gap-3">
                                                    {["Sell Products", "Get Clients", "Grow Audience"].map((goal) => (
                                                        <button
                                                            key={goal}
                                                            onClick={() => setData({ ...data, goal })}
                                                            className={`flex-1 p-3 rounded-lg border text-sm transition-all ${data.goal === goal
                                                                ? "bg-secondary/20 border-secondary text-white"
                                                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                                                                }`}
                                                        >
                                                            {goal}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            <div className="mt-8 flex justify-between items-center pt-6 border-t border-white/10">
                                <Button
                                    variant="ghost"
                                    onClick={handleBack}
                                    disabled={step === 1}
                                    className={`text-gray-400 hover:text-white ${step === 1 ? "opacity-0 pointer-events-none" : ""}`}
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                                </Button>

                                <Button
                                    onClick={handleNext}
                                    variant={step === 5 ? "neon" : "default"}
                                    className={step === 5 ? "px-8 py-6 text-lg shadow-[0_0_20px_rgba(0,240,255,0.3)]" : "px-6"}
                                    disabled={(step === 1 && !data.field)} // Validate Step 1
                                >
                                    {step === 5 ? "Generate Portfolio" : "Next Step"}
                                    {step !== 5 && <ArrowRight className="w-4 h-4 ml-2" />}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
