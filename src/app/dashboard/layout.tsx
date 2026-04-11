import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { SearchBar } from "@/components/search/search-bar";
import Link from "next/link";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const payload = await decrypt(session);

    let user = null;
    if (payload?.userId) {
        user = await prisma.user.findUnique({
            where: { id: payload.userId as string },
            select: { id: true, firstName: true, lastName: true, role: true, field: true }
        });
    }

    const userName = user ? `${user.firstName} ${user.lastName}` : "User";
    const userRole = user ? (user.field || user.role || "Creator") : "Guest";

    return (
        <div className="min-h-screen bg-black text-white flex">
            <DashboardSidebar />

            <main className="flex-1 ml-64 relative">
                {/* Top Header */}
                <header className="h-20 border-b border-white/5 bg-black/80 backdrop-blur-xl sticky top-0 z-30 px-8 flex items-center justify-between">
                    <div className="w-96">
                        <SearchBar />
                    </div>

                    <div className="flex items-center gap-6">
                        <Button size="icon" variant="ghost" className="relative text-gray-400 hover:text-white hover:bg-white/5 rounded-full">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
                        </Button>

                        <Link href="/profile" className="flex items-center gap-3 pl-6 border-l border-white/5 hover:opacity-80 transition-opacity">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-white">{userName}</p>
                                <p className="text-xs text-primary">{userRole}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary p-[1px]">
                                <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                                    <img
                                        src={user ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}` : "/logo.png"}
                                        alt="User"
                                        className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                                    />
                                </div>
                            </div>
                        </Link>
                    </div>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
