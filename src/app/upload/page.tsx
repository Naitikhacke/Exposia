"use client";

import UploadWizard from "@/components/upload/upload-wizard";
import { Navbar } from "@/components/layout/navbar";

export default function UploadPage() {
    return (
        <main className="min-h-screen bg-black">
            <Navbar />
            <div className="pt-20">
                <UploadWizard />
            </div>
        </main>
    );
}

