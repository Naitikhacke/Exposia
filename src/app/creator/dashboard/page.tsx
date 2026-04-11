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
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="card-hover bg-card border border-border text-foreground pt-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Earnings</CardTitle>
                        <div className="p-2 rounded-lg bg-secondary">
                            <DollarSign className="h-4 w-4 text-foreground" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground tracking-tight">${stats.totalEarnings.toFixed(2)}</div>
                        <p className="text-xs font-medium text-muted-foreground mt-1">Lifetime revenue</p>
                    </CardContent>
                </Card>
                <Card className="card-hover bg-card border border-border text-foreground pt-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales</CardTitle>
                        <div className="p-2 rounded-lg bg-secondary">
                            <ShoppingBag className="h-4 w-4 text-foreground" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground tracking-tight">{stats.totalSales}</div>
                        <p className="text-xs font-medium text-muted-foreground mt-1">Items sold</p>
                    </CardContent>
                </Card>
                <Card className="card-hover bg-card border border-border text-foreground pt-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Uploads</CardTitle>
                        <div className="p-2 rounded-lg bg-secondary">
                            <Package className="h-4 w-4 text-foreground" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground tracking-tight">{stats.totalUploads}</div>
                        <p className="text-xs font-medium text-muted-foreground mt-1">Assets published</p>
                    </CardContent>
                </Card>
                <Card className="card-hover bg-card border border-border text-foreground pt-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Views</CardTitle>
                        <div className="p-2 rounded-lg bg-secondary">
                            <Eye className="h-4 w-4 text-foreground" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground tracking-tight">{stats.totalViews}</div>
                        <p className="text-xs font-medium text-muted-foreground mt-1">Across all assets</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Visualizations / Larger blocks */}
                <Card className="col-span-1 bg-card border-border text-foreground">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">Recent Sales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {stats.recentSales.length > 0 ? (
                            <div className="space-y-4">
                                {stats.recentSales.map((sale: any) => (
                                    <div key={sale.id} className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 hover:bg-white/5 p-2 rounded-lg transition-colors">
                                        <div>
                                            <p className="font-semibold text-sm text-foreground">{sale.source}</p>
                                            <p className="text-xs font-medium text-muted-foreground">{formatDistanceToNow(new Date(sale.createdAt))} ago</p>
                                        </div>
                                        <div className="font-bold text-foreground tracking-tight">+${sale.amount.toFixed(2)}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
                                <div className="p-4 bg-white/5 rounded-full mb-3">
                                    <DollarSign className="w-6 h-6 opacity-40" />
                                </div>
                                <p className="font-medium">No sales yet.</p>
                            </div>
                        )}
                        <div className="mt-4 pt-4 border-t border-border">
                            <Button variant="ghost" className="w-full text-sm hover:text-white hover:bg-white/5" asChild>
                                <Link href="/creator/dashboard/sales">View All Sales</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1 bg-card border-border text-foreground">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">Recent Uploads</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {stats.recentUploads.length > 0 ? (
                            <div className="space-y-4">
                                {stats.recentUploads.map((item: any) => (
                                    <div key={item.id} className="flex items-center gap-4 border-b border-border/50 pb-3 last:border-0 hover:bg-white/5 p-2 rounded-lg transition-colors">
                                        <div className="h-12 w-12 rounded-lg bg-white/10 overflow-hidden shrink-0 border border-border">
                                            {item.previewUrl ? (
                                                <img src={item.previewUrl} alt={item.title} className="h-full w-full object-cover" />
                                            ) : (
                                                <Package className="h-5 w-5 m-auto mt-3.5 text-gray-500" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-sm text-foreground truncate">{item.title}</p>
                                            <p className="text-xs font-medium text-muted-foreground">{item.status}</p>
                                        </div>
                                        <div className="font-bold text-sm text-muted-foreground">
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
                        <div className="mt-4 pt-4 border-t border-border">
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
