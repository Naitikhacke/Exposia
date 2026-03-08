import { NextRequest, NextResponse } from "next/server"
import { verifyAccess } from "@/actions/marketplace"
import { prisma } from "@/lib/prisma"
import { readFile } from "fs/promises"
import { join } from "path"
import { stat } from "fs/promises"
import { getSession } from "@/lib/session"
import { verifySignedToken } from "@/lib/protection"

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
        const filePath = join(process.cwd(), "local-storage", "protected", item.assetUrl)

        // check if file exists
        try {
            await stat(filePath)
        } catch {
            return new NextResponse("File Not Found on Server", { status: 404 })
        }

        const fileBuffer = await readFile(filePath)

        // Determine Content Type (Basic)
        const ext = filePath.split('.').pop()?.toLowerCase()
        let contentType = "application/octet-stream"
        if (ext === "glb") contentType = "model/gltf-binary"
        if (ext === "gltf") contentType = "model/gltf+json"
        if (ext === "png") contentType = "image/png"
        if (ext === "jpg" || ext === "jpeg") contentType = "image/jpeg"
        if (ext === "mp4") contentType = "video/mp4"
        if (ext === "pdf") contentType = "application/pdf"

        return new NextResponse(fileBuffer, {
            headers: {
                "Content-Type": contentType,
                "Content-Disposition": `attachment; filename="${item.assetUrl.substring(item.assetUrl.indexOf('-') + 1)}"`
            }
        })

    } catch (error) {
        console.error("Error serving file:", error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}
