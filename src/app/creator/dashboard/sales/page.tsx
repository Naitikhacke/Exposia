import { getCreatorSales, getCreatorStats } from "@/actions/creator";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Download, TrendingUp } from "lucide-react";

export default async function SalesPage() {
    const [sales, stats] = await Promise.all([
        getCreatorSales(),
        getCreatorStats()
    ]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Sales & Earnings</h1>
                <p className="text-gray-400">Track your revenue and payout history.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-black/40 border-white/10 text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">Available Balance</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${stats?.totalEarnings.toFixed(2) || "0.00"}</div>
                        <div className="mt-4">
                            <Button className="w-full bg-green-600 hover:bg-green-500" disabled>
                                Withdraw Funds
                            </Button>
                            <p className="text-xs text-center text-gray-500 mt-2">Payouts are processed monthly.</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-black/40 border-white/10 text-white md:col-span-2">
                    <CardHeader>
                        <CardTitle>Revenue Trend</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center h-[120px] text-gray-500 border-2 border-dashed border-white/5 rounded-lg">
                        <TrendingUp className="w-6 h-6 mr-2" />
                        Chart visualization coming soon
                    </CardContent>
                </Card>
            </div>

            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/40">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <h2 className="font-semibold text-white">Transaction History</h2>
                    <Button variant="outline" size="sm" className="bg-transparent border-white/20 text-gray-300 hover:text-white">
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                    </Button>
                </div>
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-white/5 text-white uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4 font-medium">Date</th>
                            <th className="px-6 py-4 font-medium">Asset</th>
                            <th className="px-6 py-4 font-medium">Buyer</th>
                            <th className="px-6 py-4 font-medium text-right">Amount</th>
                            <th className="px-6 py-4 font-medium text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {sales.length > 0 ? (
                            sales.map((sale: any) => (
                                <tr key={sale.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        {new Date(sale.date).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-white font-medium">
                                        {sale.assetTitle}
                                    </td>
                                    <td className="px-6 py-4">
                                        {sale.buyerName}
                                    </td>
                                    <td className="px-6 py-4 text-right text-green-400 font-bold">
                                        +${sale.amount.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-500">
                                            Paid
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                    No transactions yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
