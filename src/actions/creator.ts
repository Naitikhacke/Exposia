'use server'

import { prisma } from "@/lib/prisma"
import { getSession } from "@/lib/session"
import { revalidatePath } from "next/cache"
import { writeFile, mkdir } from "fs/promises"
import { join } from "path"

export async function becomeCreator() {
    const session = await getSession()
    if (!session || !session.userId) return { error: "Unauthorized" }

    try {
        await prisma.user.update({
            where: { id: session.userId as string },
            data: { role: "creator" }
        })
        revalidatePath("/creator/dashboard")
        return { success: true }
    } catch (error) {
        return { error: "Failed to update role" }
    }
}

export async function getCreatorStats() {
    const session = await getSession()
    if (!session?.userId) return null

    const userId = session.userId as string

    const [items, earnings] = await Promise.all([
        prisma.item.count({ where: { creatorId: userId } }),
        prisma.creatorEarnings.aggregate({
            where: { creatorId: userId },
            _sum: { amount: true }
        })
    ])

    const recentUploads = await prisma.item.findMany({
        where: { creatorId: userId },
        orderBy: { createdAt: 'desc' },
        take: 5
    })

    const recentSales = await prisma.creatorEarnings.findMany({
        where: { creatorId: userId },
        orderBy: { createdAt: 'desc' },
        take: 5
    })

    return {
        totalUploads: items,
        totalEarnings: earnings._sum.amount || 0,
        totalSales: await prisma.purchase.count({
            where: { item: { creatorId: userId } }
        }),
        totalViews: 0, // Placeholder
        recentUploads,
        recentSales
    }
}

export async function getCreatorAssets() {
    const session = await getSession()
    if (!session?.userId) return []

    return await prisma.item.findMany({
        where: { creatorId: session.userId as string },
        orderBy: { createdAt: 'desc' }
    })
}

export async function getCreatorSales() {
    const session = await getSession()
    if (!session?.userId) return []

    const transactions = await prisma.transaction.findMany({
        where: {
            item: { creatorId: session.userId as string },
            status: "completed"
        },
        include: {
            buyer: { select: { firstName: true, lastName: true, email: true, id: true } },
            item: { select: { title: true, id: true } }
        },
        orderBy: { timestamp: 'desc' }
    })

    return transactions.map(t => ({
        id: t.id,
        buyerName: `${t.buyer.firstName} ${t.buyer.lastName}`,
        assetTitle: t.item.title,
        date: t.timestamp,
        amount: t.itemPrice
    }))
}

export async function createAsset(formData: FormData) {
    const session = await getSession()
    if (!session?.userId) return { error: "Unauthorized" }

    const userId = session.userId as string

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const category = formData.get("category") as string
    const type = formData.get("type") as string
    const tags = formData.get("tags") as string
    const priceStr = formData.get("price") as string
    const price = parseFloat(priceStr) || 0

    const files = formData.getAll('file') as File[]
    if (!files.length) return { error: "No files" }

    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    const assetDirName = `${uniqueSuffix}`
    const baseUploadDir = join(process.cwd(), 'local-storage', 'protected')

    const assetPath = join(baseUploadDir, assetDirName)
    await mkdir(assetPath, { recursive: true })

    let mainFile = ""
    let previewUrl = "/placeholder.jpg"

    for (const file of files) {
        const buffer = Buffer.from(await file.arrayBuffer())
        const filePath = join(assetPath, file.name)
        await writeFile(filePath, buffer)

        if (!mainFile && (file.name.endsWith('.glb') || file.name.endsWith('.gltf') || file.name.endsWith('.obj') || file.name.match(/\.(jpg|jpeg|png|mp4)$/i))) {
            mainFile = join(assetDirName, file.name)
        }

        if (file.type.startsWith('image/')) {
            const publicPreviewDir = join(process.cwd(), 'public', 'uploads', 'previews')
            await mkdir(publicPreviewDir, { recursive: true })
            const publicName = `prev-${assetDirName}-${file.name}`
            await writeFile(join(publicPreviewDir, publicName), buffer)
            previewUrl = `/uploads/previews/${publicName}`
        }
    }

    try {
        await prisma.item.create({
            data: {
                creatorId: userId,
                title,
                description,
                category,
                tags,
                assetType: type,
                assetUrl: assetDirName,
                previewUrl,
                price,
                isPaid: price > 0,
                status: 'pending',
                currency: "USD"
            }
        })
        revalidatePath("/creator/dashboard")
        revalidatePath("/creator/dashboard/assets")
        return { success: true }
    } catch (e) {
        console.error(e)
        return { error: "Database error" }
    }
}

export async function updateCreatorProfile(formData: FormData) {
    const session = await getSession()
    if (!session?.userId) return { error: "Unauthorized" }

    const bio = formData.get("bio") as string
    const portfolioLink = formData.get("portfolioLink") as string

    await prisma.user.update({
        where: { id: session.userId as string },
        data: {
            bio,
            portfolioLink
        }
    })

    revalidatePath("/creator/dashboard")
    revalidatePath("/creator/dashboard/settings")
    return { success: true }
}

export async function deleteAsset(itemId: string) {
    const session = await getSession()
    if (!session?.userId) return { error: "Unauthorized" }

    // Verify ownership
    const item = await prisma.item.findUnique({
        where: { id: itemId }
    })

    if (!item || item.creatorId !== session.userId) {
        return { error: "Unauthorized" }
    }

    try {
        await prisma.item.delete({
            where: { id: itemId }
        })
        revalidatePath("/creator/dashboard/assets")
        return { success: true }
    } catch (error) {
        return { error: "Failed to delete item" }
    }
}
