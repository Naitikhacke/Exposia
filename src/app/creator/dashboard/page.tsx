import { getCreatorStats } from "@/actions/creator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import { Activity, DollarSign, Eye, Package, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function DashboardOverviewPage() {
    const stats = await getCreatorStats();

    if (!stats) return null; // Should not happen due to layout check

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
                <p className="text-gray-400 mt-2">Welcome back, here's how your assets are performing.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-black/40 border-white/10 text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">Total Earnings</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${stats.totalEarnings.toFixed(2)}</div>
                        <p className="text-xs text-gray-500 mt-1">Lifetime revenue</p>
                    </CardContent>
                </Card>
                <Card className="bg-black/40 border-white/10 text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">Total Sales</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-blue-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalSales}</div>
                        <p className="text-xs text-gray-500 mt-1">Items sold</p>
                    </CardContent>
                </Card>
                <Card className="bg-black/40 border-white/10 text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">Total Uploads</CardTitle>
                        <Package className="h-4 w-4 text-purple-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalUploads}</div>
                        <p className="text-xs text-gray-500 mt-1">Assets published</p>
                    </CardContent>
                </Card>
                <Card className="bg-black/40 border-white/10 text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">Total Views</CardTitle>
                        <Eye className="h-4 w-4 text-orange-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalViews}</div>
                        <p className="text-xs text-gray-500 mt-1">Across all assets</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Visualizations / Larger blocks */}
                <Card className="col-span-1 bg-black/40 border-white/10 text-white">
                    <CardHeader>
                        <CardTitle>Recent Sales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {stats.recentSales.length > 0 ? (
                            <div className="space-y-4">
                                {stats.recentSales.map((sale: any) => (
                                    <div key={sale.id} className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0">
                                        <div>
                                            <p className="font-medium text-sm text-white">{sale.source}</p>
                                            <p className="text-xs text-gray-500">{formatDistanceToNow(new Date(sale.createdAt))} ago</p>
                                        </div>
                                        <div className="font-bold text-green-400">+${sale.amount.toFixed(2)}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                <DollarSign className="w-8 h-8 mx-auto mb-2 opacity-20" />
                                No sales yet.
                            </div>
                        )}
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <Button variant="ghost" className="w-full text-sm hover:text-white hover:bg-white/5" asChild>
                                <Link href="/creator/dashboard/sales">View All Sales</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1 bg-black/40 border-white/10 text-white">
                    <CardHeader>
                        <CardTitle>Recent Uploads</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {stats.recentUploads.length > 0 ? (
                            <div className="space-y-4">
                                {stats.recentUploads.map((item: any) => (
                                    <div key={item.id} className="flex items-center gap-4 border-b border-white/5 pb-2 last:border-0">
                                        <div className="h-10 w-10 rounded bg-white/10 overflow-hidden shrink-0">
                                            {item.previewUrl ? (
                                                <img src={item.previewUrl} alt={item.title} className="h-full w-full object-cover" />
                                            ) : (
                                                <Package className="h-5 w-5 m-auto mt-2.5 text-gray-500" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-sm text-white truncate">{item.title}</p>
                                            <p className="text-xs text-gray-500">{item.status}</p>
                                        </div>
                                        <div className="font-medium text-xs text-gray-400">
                                            {item.price > 0 ? `$${item.price}` : 'Free'}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                <UploadPlaceholder />
                            </div>
                        )}
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <Button variant="ghost" className="w-full text-sm hover:text-white hover:bg-white/5" asChild>
                                <Link href="/creator/dashboard/assets">View My Assets</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function UploadPlaceholder() {
    return (
        <div className="flex flex-col items-center">
            <Package className="w-8 h-8 mb-2 opacity-20" />
            <p>No assets uploaded.</p>
            <Button variant="link" className="text-blue-400" asChild>
                <Link href="/creator/dashboard/upload">Upload your first asset</Link>
            </Button>
        </div>
    )
}
