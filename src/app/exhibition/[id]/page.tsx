import { prisma } from "@/lib/prisma";
import { ExhibitionClient } from "./exhibition-client";
import { notFound } from "next/navigation";

export default async function ExhibitionPage({ params }: { params: { id: string } }) {
    const { id } = await params;
    
    if (!id) return notFound();

    const project = await prisma.project.findUnique({
        where: { id },
        include: {
            user: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    field: true
                }
            },
            _count: {
                select: { likes: true }
            }
        }
    });

    if (!project) return notFound();

    return <ExhibitionClient project={project} />;
}
