
"use client";

import { useEffect, useState } from "react";
import { collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import { useUser } from "@/contexts/UserContext";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DateRange } from "react-day-picker";
import { AlertTriangle } from "lucide-react";

interface WasteAlert {
    id: string;
    amazonAccountId: string;
    campaign_name: string;
    created_at: Timestamp;
    alert_type: string;
    alert_severity: "normal" | "severe";
    recommended_action: string;
    spend: number;
}

export function WasteAlertsTable() {
    const { user, userProfile } = useUser();
    const [alerts, setAlerts] = useState<WasteAlert[]>([]);
    const [filteredAlerts, setFilteredAlerts] = useState<WasteAlert[]>([]);
    const [loading, setLoading] = useState(true);
    const [accountFilter, setAccountFilter] = useState("all");
    const [campaignFilter, setCampaignFilter] = useState("");
    const [dateRangeFilter, setDateRangeFilter] = useState<DateRange | undefined>();

    useEffect(() => {
        const fetchAlerts = async () => {
            if (!userProfile) return;

            setLoading(true);
            const alertsQuery = query(
                collection(db, "waste_alerts"),
                where("agencyId", "==", userProfile.agencyId)
            );
            const alertsSnapshot = await getDocs(alertsQuery);
            const alertsData = alertsSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as WasteAlert[];
            setAlerts(alertsData);
            setFilteredAlerts(alertsData);
            setLoading(false);
        };

        fetchAlerts();
    }, [userProfile]);

    useEffect(() => {
        let newFilteredAlerts = alerts;

        if (accountFilter !== "all") {
            newFilteredAlerts = newFilteredAlerts.filter(alert => alert.amazonAccountId === accountFilter);
        }

        if (campaignFilter) {
            newFilteredAlerts = newFilteredAlerts.filter(alert => alert.campaign_name.toLowerCase().includes(campaignFilter.toLowerCase()));
        }

        if (dateRangeFilter?.from && dateRangeFilter?.to) {
            newFilteredAlerts = newFilteredAlerts.filter(alert => {
                const alertDate = alert.created_at.toDate();
                return alertDate >= dateRangeFilter.from! && alertDate <= dateRangeFilter.to!;
            });
        }

        setFilteredAlerts(newFilteredAlerts);
    }, [accountFilter, campaignFilter, dateRangeFilter, alerts]);

    if (loading) {
        return <div>Loading...</div>;
    }

    const uniqueAccounts = [...new Set(alerts.map(alert => alert.amazonAccountId))];

    return (
        <div>
            <div className="flex items-center space-x-4 mb-4">
                <Select onValueChange={setAccountFilter} defaultValue="all">
                    <SelectTrigger>
                        <SelectValue placeholder="Filter by account..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Accounts</SelectItem>
                        {uniqueAccounts.map(account => (
                            <SelectItem key={account} value={account}>{account}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Input
                    placeholder="Filter by campaign..."
                    value={campaignFilter}
                    onChange={(e) => setCampaignFilter(e.target.value)}
                />
                {/* Date range picker will be added here */}
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Account</TableHead>
                        <TableHead>Campaign</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Alert Type</TableHead>
                        <TableHead>Wasted Spend</TableHead>
                        <TableHead>Recommendation</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredAlerts.map(alert => (
                        <TableRow key={alert.id} className={alert.alert_severity === 'severe' ? 'bg-red-100' : ''}>
                            <TableCell>{alert.amazonAccountId}</TableCell>
                            <TableCell>{alert.campaign_name}</TableCell>
                            <TableCell>{alert.created_at.toDate().toLocaleDateString()}</TableCell>
                            <TableCell>
                                <div className="flex items-center">
                                    {alert.alert_severity === 'severe' && <AlertTriangle className="w-4 h-4 mr-2 text-red-500" />}
                                    {alert.alert_type}
                                </div>
                            </TableCell>
                            <TableCell>${alert.spend.toFixed(2)}</TableCell>
                            <TableCell>{alert.recommended_action}</TableCell>
                            <TableCell>
                                <Button variant={alert.alert_severity === 'severe' ? 'destructive' : 'default'}>
                                    Take Action
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
