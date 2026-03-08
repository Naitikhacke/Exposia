import { createHmac, timingSafeEqual } from "crypto"

const SECRET = process.env.SESSION_SECRET || "super-secure-secret-key-change-me"

export function generateSignedToken(itemId: string, userId: string, expirySeconds = 300): string {
    const expires = Math.floor(Date.now() / 1000) + expirySeconds
    const data = `${itemId}:${userId}:${expires}`
    const signature = createHmac("sha256", SECRET).update(data).digest("hex")
    return `${expires}.${signature}`
}

export function verifySignedToken(token: string, itemId: string, userId: string): boolean {
    const [expiresStr, signature] = token.split(".")
    if (!expiresStr || !signature) return false

    const expires = parseInt(expiresStr)
    if (Date.now() / 1000 > expires) return false

    const data = `${itemId}:${userId}:${expires}`
    const expectedSignature = createHmac("sha256", SECRET).update(data).digest("hex")

    // Constant time comparison to prevent timing attacks
    const sigBuffer = Buffer.from(signature)
    const expectedBuffer = Buffer.from(expectedSignature)

    if (sigBuffer.length !== expectedBuffer.length) return false
    return timingSafeEqual(sigBuffer, expectedBuffer)
}
