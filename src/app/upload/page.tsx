import UploadWizard from "@/components/upload/upload-wizard";
import { Navbar } from "@/components/layout/navbar";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function UploadPage() {
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const payload = await decrypt(session);

    let user = null;
    if (payload?.userId) {
        user = await prisma.user.findUnique({
            where: { id: payload.userId as string },
            select: { id: true, firstName: true, lastName: true, email: true }
        });
    }

    return (
        <main className="min-h-screen bg-black">
            <Navbar user={user} />
            <div className="pt-20">
                <UploadWizard />
            </div>
        </main>
    );
}

