import { NextRequest, NextResponse } from "next/server"
import { verifyAccess } from "@/actions/marketplace"
import { prisma } from "@/lib/prisma"
import { getSession } from "@/lib/session"
import { verifySignedToken } from "@/lib/protection"
import { supabaseClient } from "@/lib/supabaseClient"

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {

    const resolvedParams = await params
    const id = resolvedParams.id
    const searchParams = req.nextUrl.searchParams
    const token = searchParams.get("token")
    const session = await getSession() // Keep session check as backup/alternative

    // Access Check: 
    // 1. If valid token provided, allow (Temporal access)
    // 2. If no token, check session & purchase (Direct access via browser if logged in)

    let hasAccess = false

    if (token && session?.userId) {
        if (verifySignedToken(token, id, session.userId as string)) {
            hasAccess = true
        }
    } else {
        hasAccess = await verifyAccess(id)
    }

    if (!hasAccess) {
        return new NextResponse("Forbidden: Valid Access Token or Purchase Required", { status: 403 })
    }

    const item = await prisma.item.findUnique({ where: { id } })
    if (!item || !item.assetUrl) {
        return new NextResponse("Not Found", { status: 404 })
    }

    try {
        const { data: publicUrlData } = supabaseClient.storage
            .from('protected_assets')
            .getPublicUrl(item.assetUrl)

        return NextResponse.redirect(publicUrlData.publicUrl)
    } catch (error) {
        console.error("Error serving file:", error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}
