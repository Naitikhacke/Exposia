import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function ProfileRedirectPage() {
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const payload = await decrypt(session);
    const userId = payload?.userId as string | undefined;

    if (!userId) {
        redirect("/login");
    }

    redirect(`/profile/${userId}`);
}
