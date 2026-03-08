import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { SettingsForm } from "@/components/creator/settings-form";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
    const session = await getSession();
    if (!session?.userId) redirect("/login");

    const user = await prisma.user.findUnique({
        where: { id: session.userId as string }
    });

    if (!user) return null;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Creator Settings</h1>
                <p className="text-gray-400">Manage your profile and presence.</p>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-xl p-8">
                <SettingsForm user={user} />
            </div>
        </div>
    );
}
