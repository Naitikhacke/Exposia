import { getProjectById } from "@/actions/projects";
import { ProjectViewer } from "@/components/project/project-viewer";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function ProjectPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const project = await getProjectById(id);
    const session = await getSession();

    if (!project) {
        notFound();
    }

    const typedSession = session as { "userId"?: string } | null | undefined;
    const currentUser = typedSession?.userId ? { id: typedSession.userId as string } : null;

    return <ProjectViewer project={project} currentUser={currentUser} />;
}
