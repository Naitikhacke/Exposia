'use server'

import { prisma } from "@/lib/prisma"
import { getSession } from "@/lib/session"
import { revalidatePath } from "next/cache"
import { writeFile } from "fs/promises"
import { join } from "path"
import { generateSignedToken } from "@/lib/protection"

// --- Configuration ---
const PLATFORM_FEE_PERCENT = 0.05 // 5%

export async function createItem(formData: FormData) {
    const session = await getSession()
    if (!session || !session.userId) {
        return { error: "Untitled" }
    }
    const userId = session.userId as string

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const category = formData.get("category") as string
    const assetType = formData.get("assetType") as string
    const tags = formData.get("tags") as string
    const isPaid = formData.get("isPaid") === "true"
    const priceStr = formData.get("price") as string
    const price = isPaid && priceStr ? parseFloat(priceStr) : 0
    const status = formData.get("status") as string || "published"

    const assetFile = formData.get("assetFile") as File
    const previewFile = formData.get("previewFile") as File

    if (!assetFile || !title) {
        return { error: "Missing required fields" }
    }

    // Save Asset File (Protected)
    const assetBuffer = Buffer.from(await assetFile.arrayBuffer())
    const assetFileName = `${Date.now()}-${assetFile.name.replace(/\s/g, '_')}`
    const assetPath = join(process.cwd(), "local-storage", "protected", assetFileName)
    await writeFile(assetPath, assetBuffer)

    // Save Preview File (Public)
    let previewUrl = ""
    if (previewFile) {
        const previewBuffer = Buffer.from(await previewFile.arrayBuffer())
        const previewFileName = `${Date.now()}-preview-${previewFile.name.replace(/\s/g, '_')}`
        const previewPath = join(process.cwd(), "public", "uploads", "previews", previewFileName)
        await writeFile(previewPath, previewBuffer)
        previewUrl = `/uploads/previews/${previewFileName}`
    } else {
        previewUrl = "/placeholder-preview.jpg"
    }

    try {
        const item = await prisma.item.create({
            data: {
                creatorId: userId,
                title,
                description,
                category,
                assetType,
                tags,
                isPaid,
                price: isPaid ? price : 0,
                status,
                assetUrl: assetFileName,
                previewUrl,
                currency: "USD",
                licenseCommercial: false,
                allowRemix: false
            }
        })

        revalidatePath("/marketplace")
        return { success: true, itemId: item.id }
    } catch (error) {
        console.error("Failed to create item:", error)
        return { error: "Database error" }
    }
}

export async function getMarketplaceItems(sortBy: string = "newest") {
    const session = await getSession()
    const userId = session?.userId as string | undefined

    let orderBy: any = { createdAt: "desc" }

    if (sortBy === "rating") {
        orderBy = { averageRating: "desc" }
    } else if (sortBy === "count") {
        orderBy = { totalRatingsCount: "desc" }
    }

    const items = await prisma.item.findMany({
        where: { status: "published" },
        include: { creator: true },
        orderBy: orderBy
    })

    // If user is logged in, check purchases and ratings
    let userPurchases: Set<string> = new Set()
    let userRatings: Map<string, number> = new Map()

    if (userId) {
        const purchases = await prisma.purchase.findMany({
            where: { buyerId: userId },
            select: { itemId: true }
        })
        purchases.forEach((p: any) => userPurchases.add(p.itemId))

        const ratings = await prisma.rating.findMany({
            where: { userId: userId },
            select: { itemId: true, rating: true }
        })
        ratings.forEach((r: any) => userRatings.set(r.itemId, r.rating))
    }

    return items.map((item: any) => ({
        ...item,
        isPurchased: userId ? (item.creatorId === userId || userPurchases.has(item.id)) : false,
        myRating: userId ? (userRatings.get(item.id) || 0) : 0
    }))
}

export async function getItemDetails(itemId: string) {
    return await prisma.item.findUnique({
        where: { id: itemId },
        include: { creator: true }
    })
}

export async function processPurchase(itemId: string) {
    const session = await getSession()
    if (!session || !session.userId) {
        throw new Error("Unauthorized")
    }
    const userId = session.userId as string

    const item = await prisma.item.findUnique({
        where: { id: itemId }
    })

    if (!item) throw new Error("Item not found")

    // Check if already purchased
    const existing = await prisma.purchase.findUnique({
        where: {
            buyerId_itemId: {
                buyerId: userId,
                itemId: itemId
            }
        }
    })

    if (existing) return { success: true, message: "Already purchased" }

    // Pricing Logic: Buyer Pays Fee
    const price = item.price || 0
    const platformFee = price * PLATFORM_FEE_PERCENT
    const totalAmount = price + platformFee

    try {
        await prisma.$transaction([
            // Create Transaction Record
            prisma.transaction.create({
                data: {
                    buyerId: userId,
                    itemId: itemId,
                    itemPrice: price,
                    platformFee: platformFee,
                    totalAmount: totalAmount,
                    status: "completed"
                }
            }),
            // Create Purchase Record (Access Grant)
            prisma.purchase.create({
                data: {
                    buyerId: userId,
                    itemId: itemId
                }
            }),
            // Credit Creator (They get full asking price)
            prisma.creatorEarnings.create({
                data: {
                    creatorId: item.creatorId,
                    amount: price,
                    source: `Sale: ${item.title}`
                }
            }),
            // Credit Platform
            prisma.platformEarnings.create({
                data: {
                    amount: platformFee,
                    source: `Fee: ${item.title}`
                }
            })
        ])

        return { success: true }
    } catch (error) {
        console.error("Purchase failed", error)
        return { error: "Transaction failed" }
    }
}

export async function getDownloadUrl(itemId: string) {
    const session = await getSession()
    if (!session || !session.userId) return { error: "Unauthorized" }

    // Verify Purchase
    const hasAccess = await verifyAccess(itemId)
    if (!hasAccess) return { error: "No access" }

    // Generate Signed URL
    const token = generateSignedToken(itemId, session.userId as string)
    return { url: `/api/assets/${itemId}?token=${token}` }
}

export async function verifyAccess(itemId: string) {
    const session = await getSession()
    if (!session || !session.userId) return false
    const userId = session.userId as string

    const item = await prisma.item.findUnique({ where: { id: itemId } })
    if (!item) return false

    if (item.creatorId === userId) return true
    if (!item.isPaid) return true

    const purchase = await prisma.purchase.findUnique({
        where: {
            buyerId_itemId: {
                buyerId: userId,
                itemId: itemId
            }
        }
    })

    return !!purchase
}

export async function rateItem(itemId: string, ratingValue: number) {
    const session = await getSession()
    if (!session || !session.userId) {
        return { error: "Unauthorized" }
    }
    const userId = session.userId as string

    if (ratingValue < 1 || ratingValue > 5) return { error: "Invalid rating" }

    try {
        // Upsert Rating
        await prisma.rating.upsert({
            where: {
                userId_itemId: {
                    userId: userId,
                    itemId: itemId
                }
            },
            update: { rating: ratingValue },
            create: {
                userId: userId,
                itemId: itemId,
                rating: ratingValue
            }
        })

        // Recalculate Aggregates
        const aggregations = await prisma.rating.aggregate({
            where: { itemId: itemId },
            _avg: { rating: true },
            _count: { rating: true }
        })

        const averageRating = aggregations._avg.rating || 0
        const totalRatingsCount = aggregations._count.rating || 0

        // Update Item Cache
        await prisma.item.update({
            where: { id: itemId },
            data: {
                averageRating,
                totalRatingsCount
            }
        })

        revalidatePath("/marketplace")
        return { success: true, averageRating, totalRatingsCount }

    } catch (error) {
        console.error("Rate item failed:", error)
        return { error: "Failed to submit rating" }
    }
}

