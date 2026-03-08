"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { updateCreatorProfile } from "@/actions/creator";
import { Loader2, Camera } from "lucide-react";

interface SettingsFormProps {
    user: any;
}

export function SettingsForm({ user }: SettingsFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (formData: FormData) => {
        setIsLoading(true);
        try {
            await updateCreatorProfile(formData);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form action={handleSubmit} className="space-y-8 max-w-2xl">
            <div className="space-y-6">
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <div className="h-24 w-24 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border-2 border-white/20">
                            {/* Assuming no avatar field in schema yet, using initials */}
                            <span className="text-3xl font-bold text-gray-500">
                                {user.firstName?.[0]}{user.lastName?.[0]}
                            </span>
                        </div>
                        <button type="button" className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-500 border border-black shadow-lg">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>
                    <div>
                        <h3 className="text-lg font-medium text-white">Profile Picture</h3>
                        <p className="text-sm text-gray-400">Jpg, Png or Gif. Max 2MB.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-white">First Name</Label>
                        <Input
                            id="firstName"
                            name="firstName"
                            defaultValue={user.firstName}
                            disabled
                            className="bg-black/50 border-white/10 text-gray-400"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-white">Last Name</Label>
                        <Input
                            id="lastName"
                            name="lastName"
                            defaultValue={user.lastName}
                            disabled
                            className="bg-black/50 border-white/10 text-gray-400"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="bio" className="text-white">Bio</Label>
                    <Textarea
                        id="bio"
                        name="bio"
                        rows={4}
                        defaultValue={user.bio || ""}
                        placeholder="Tell us about yourself..."
                        className="bg-black/50 border-white/10 text-white resize-none"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="portfolioLink" className="text-white">Portfolio Link</Label>
                    <Input
                        id="portfolioLink"
                        name="portfolioLink"
                        defaultValue={user.portfolioLink || ""}
                        placeholder="https://your-portfolio.com"
                        className="bg-black/50 border-white/10 text-white"
                    />
                </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-white/10">
                <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-500">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Changes
                </Button>
            </div>
        </form>
    );
}
