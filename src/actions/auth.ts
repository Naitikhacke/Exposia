'use server'

import { prisma } from '@/lib/prisma';
import { createSession, deleteSession } from '@/lib/session';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { generateOTP, sendOTP } from '@/lib/otp';

export async function checkEmailExists(email: string) {
    if (!email) return false;
    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        return !!existingUser;
    } catch {
        return false;
    }
}

export async function requestSignupOTP(formData: FormData) {
    const email = formData.get('email') as string;
    if (!email) return { error: 'Email is required' };

    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) return { error: 'User already exists' };

        const otp = generateOTP();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        await prisma.oTP.upsert({
            where: { email },
            update: { code: otp, expiresAt },
            create: { email, code: otp, expiresAt }
        });

        const sendResult = await sendOTP(email, otp);
        if (!sendResult.success) {
            return { error: 'Failed to send OTP email. Please wait or try again later.' };
        }

        return { success: true };
    } catch (error) {
        console.error('OTP request error:', error);
        return { error: `Error: ${(error as Error).message}` };
    }
}

export async function registerUser(formData: FormData) {
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const roles = formData.get('roles') as string;
    const otp = formData.get('otp') as string;

    if (!firstName || !lastName || !email || !password || !roles || !otp) {
        return { error: 'All fields are required' };
    }

    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) return { error: 'User already exists' };

        // Verify OTP
        const otpRecord = await prisma.oTP.findUnique({ where: { email } });
        if (!otpRecord || otpRecord.code !== otp || otpRecord.expiresAt < new Date()) {
            return { error: 'Invalid or expired OTP code' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                firstName,
                lastName,
                email,
                password: hashedPassword,
                role: roles,
            },
        });

        // Delete OTP after successful registration
        await prisma.oTP.delete({ where: { email } });

        await createSession(user.id);
    } catch (error) {
        console.error('Registration error details:', error);
        return { error: `Error: ${(error as Error).message}` };
    }

    redirect('/onboarding');
}

export async function loginUser(formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
        return { error: 'All fields are required' };
    }

    try {
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return { error: 'Invalid credentials' };
        }

        // Generate and send OTP for 2FA
        const otp = generateOTP();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

        await prisma.oTP.upsert({
            where: { email },
            update: { code: otp, expiresAt },
            create: { email, code: otp, expiresAt }
        });

        const sendResult = await sendOTP(email, otp);
        if (!sendResult.success) {
            return { error: 'Failed to send OTP email.' };
        }

        return { requireOtp: true };
    } catch (error) {
        console.error('Login error:', error);
        return { error: `Error: ${(error as Error).message}` };
    }
}

export async function verifyLoginOTP(formData: FormData) {
    const email = formData.get('email') as string;
    const otp = formData.get('otp') as string;

    if (!email || !otp) return { error: 'Email and OTP are required' };

    try {
        const otpRecord = await prisma.oTP.findUnique({ where: { email } });
        if (!otpRecord || otpRecord.code !== otp || otpRecord.expiresAt < new Date()) {
            return { error: 'Invalid or expired OTP code' };
        }

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return { error: 'User not found' };

        // Delete OTP after successful login
        await prisma.oTP.delete({ where: { email } });

        await createSession(user.id);
    } catch (error) {
        console.error('OTP verification error:', error);
        return { error: `Error: ${(error as Error).message}` };
    }

    redirect('/');
}

export async function logoutUser() {
    await deleteSession();
    redirect('/login');
}
