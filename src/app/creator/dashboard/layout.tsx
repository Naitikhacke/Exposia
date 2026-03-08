import { getSession } from "@/lib/session"
import { prisma } from "@/lib/prisma"
import { CreatorSidebar } from "@/components/creator/sidebar"
import { BecomeCreator } from "@/components/creator/become-creator"
import { redirect } from "next/navigation"

async function getUser(userId: string) {
    return await prisma.user.findUnique({
        where: { id: userId }
    })
}

export default async function CreatorDashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await getSession()
    if (!session?.userId) {
        redirect("/login")
    }

    const user = await getUser(session.userId as string)
    if (!user) redirect("/login")

    // Check Role
    const isCreator = user.role === "creator" || user.role?.includes("creator")

    if (!isCreator) {
        return (
            <div className="min-h-screen pt-20 px-4 bg-background">
                <BecomeCreator />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <CreatorSidebar />
            <main className="pl-64 pt-20 min-h-screen">
                <div className="max-w-7xl mx-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}
