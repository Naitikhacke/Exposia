import { UploadAssetForm } from "@/components/creator/upload-asset-form";

export default function UploadPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Upload New Asset</h1>
                <p className="text-gray-400">Share your digital creations with the world.</p>
            </div>
            <UploadAssetForm />
        </div>
    );
}
