import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { CheckoutClient } from "./checkout-client";

export default async function CheckoutPage() {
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

    return <CheckoutClient user={user} />;
}
