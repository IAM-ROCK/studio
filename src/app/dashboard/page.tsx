
"use client";

import { Dashboard } from "@/components/Dashboard";
import { WasteAlertsTable } from "@/components/WasteAlertsTable";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
    const { user, loading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return null;
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <Dashboard />
            <h2 className="text-2xl font-bold mt-8 mb-4">Waste Alerts</h2>
            <WasteAlertsTable />
        </div>
    );
}
