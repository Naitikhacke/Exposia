'use server'

import { prisma } from '@/lib/prisma';
import { createSession, deleteSession } from '@/lib/session';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';

export async function registerUser(formData: FormData) {
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const roles = formData.get('roles') as string; // Expecting JSON string or comma-separated

    console.log("Registration attempt:", { firstName, lastName, email, roles });

    if (!firstName || !lastName || !email || !password || !roles) {
        console.log("Missing fields");
        return { error: 'All fields are required' };
    }

    try {
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            console.log("User already exists");
            return { error: 'User already exists' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                firstName,
                lastName,
                email,
                password: hashedPassword,
                role: roles, // Storing as string
            },
        });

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
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return { error: 'Invalid credentials' };
        }

        await createSession(user.id);

    } catch (error) {
        console.error('Login error:', error);
        return { error: `Error: ${(error as Error).message}` };
    }

    redirect('/');
}

export async function logoutUser() {
    await deleteSession();
    redirect('/login');
}
