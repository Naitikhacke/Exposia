import { getCreatorAssets } from "@/actions/creator";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Eye, Edit } from "lucide-react";
import { DeleteAssetButton } from "@/components/creator/delete-asset-button";

export default async function AssetsPage() {
    const assets = await getCreatorAssets();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">My Assets</h1>
                    <p className="text-gray-400">Manage your uploaded content.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-500" asChild>
                    <Link href="/creator/dashboard/upload">
                        <Plus className="w-4 h-4 mr-2" />
                        Upload New
                    </Link>
                </Button>
            </div>

            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/40">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-white/5 text-white uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4 font-medium">Asset</th>
                            <th className="px-6 py-4 font-medium">Price</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Views</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {assets.length > 0 ? (
                            assets.map((asset: any) => (
                                <tr key={asset.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded bg-white/10 overflow-hidden shrink-0">
                                                {asset.previewUrl ? (
                                                    <img src={asset.previewUrl} alt="" className="h-full w-full object-cover" />
                                                ) : null}
                                            </div>
                                            <div>
                                                <div className="font-medium text-white">{asset.title}</div>
                                                <div className="text-xs">{asset.category}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-white">
                                        {asset.isPaid ? `$${asset.price}` : "Free"}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${asset.status === 'published' || asset.status === 'approved' ? "bg-green-500/10 text-green-500" :
                                                asset.status === 'pending' ? "bg-yellow-500/10 text-yellow-500" :
                                                    "bg-red-500/10 text-red-500"
                                            }`}>
                                            {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {asset.totalRatingsCount ? asset.totalRatingsCount * 5 : 0}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-white" title="View Public Page" asChild>
                                                <Link href={`/marketplace/item/${asset.id}`} target="_blank">
                                                    <Eye className="w-4 h-4" />
                                                </Link>
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-blue-400" title="Edit">
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <DeleteAssetButton itemId={asset.id} />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                    No assets found. Start uploading!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
