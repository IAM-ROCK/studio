
"use client";

import { useEffect, useState } from "react";
import { collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import { useUser } from "@/contexts/UserContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdEfficiencyScoreGauge } from "@/components/AdEfficiencyScoreGauge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface DashboardMetrics {
    totalSpend: number;
    totalSales: number;
    totalAcos: number;
    totalWastedSpend: number;
}

interface AdEfficiencyScore {
    score: number;
    accountId: string;
}

export function Dashboard() {
    const { user, userProfile } = useUser();
    const [metrics, setMetrics] = useState<DashboardMetrics>({ totalSpend: 0, totalSales: 0, totalAcos: 0, totalWastedSpend: 0 });
    const [efficiencyScore, setEfficiencyScore] = useState<AdEfficiencyScore | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
    const [availableAccounts, setAvailableAccounts] = useState<string[]>([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!userProfile) return;
            setLoading(true);

            const accountsQuery = query(collection(db, "amazon_accounts"), where("agencyId", "==", userProfile.agencyId));
            const accountsSnapshot = await getDocs(accountsQuery);
            const accountIds = accountsSnapshot.docs.map(doc => doc.id);
            setAvailableAccounts(accountIds);

            if (accountIds.length > 0) {
                setSelectedAccount(accountIds[0]);
            }

            setLoading(false);
        };

        fetchDashboardData();
    }, [userProfile]);

    useEffect(() => {
        const fetchAccountData = async () => {
            if (!selectedAccount) return;

            const today = new Date().toISOString().slice(0, 10);

            const metricsQuery = query(
                collection(db, "account_metrics"),
                where("accountId", "==", selectedAccount),
                where("date", "==", today)
            );
            const metricsSnapshot = await getDocs(metricsQuery);

            let totalSpend = 0;
            let totalSales = 0;
            let totalAcos = 0;

            if (!metricsSnapshot.empty) {
                const doc = metricsSnapshot.docs[0].data();
                totalSpend = doc.spend;
                totalSales = doc.sales;
                totalAcos = doc.acos;
            }

            const wasteAlertsQuery = query(
                collection(db, "waste_alerts"),
                where("amazonAccountId", "==", selectedAccount),
                where("status", "==", "new")
            );
            const wasteAlertsSnapshot = await getDocs(wasteAlertsQuery);
            const totalWastedSpend = wasteAlertsSnapshot.docs.reduce((sum, doc) => sum + doc.data().spend, 0);

            setMetrics({ totalSpend, totalSales, totalAcos, totalWastedSpend });

            const scoreQuery = query(
                collection(db, "ad_efficiency_scores"),
                where("accountId", "==", selectedAccount),
                orderBy("date", "desc"),
                limit(1)
            );
            const scoreSnapshot = await getDocs(scoreQuery);
            if (!scoreSnapshot.empty) {
                setEfficiencyScore(scoreSnapshot.docs[0].data() as AdEfficiencyScore);
            } else {
                setEfficiencyScore(null);
            }
        };

        if (selectedAccount) {
            fetchAccountData();
        }
    }, [selectedAccount]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Account Dashboard</h2>
                <Select onValueChange={setSelectedAccount} value={selectedAccount || ''}>
                    <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Select an account" />
                    </SelectTrigger>
                    <SelectContent>
                        {availableAccounts.map(account => (
                            <SelectItem key={account} value={account}>{account}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Ad Efficiency Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {efficiencyScore ? (
                            <AdEfficiencyScoreGauge score={efficiencyScore.score} />
                        ) : (
                            <div className="text-center text-gray-500">No score available</div>
                        )}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Total Spend</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">${metrics.totalSpend.toFixed(2)}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Total Sales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">${metrics.totalSales.toFixed(2)}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Wasted Spend</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">${metrics.totalWastedSpend.toFixed(2)}</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
