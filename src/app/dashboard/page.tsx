
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DASHBOARD_STATS, MOCK_KEYWORDS } from "@/lib/mock-data"
import { TrendingDown, TrendingUp, DollarSign, Target, Percent, AlertCircle } from "lucide-react"

export default function DashboardPage() {
  const wasteCount = MOCK_KEYWORDS.filter(k => k.alertType !== 'Healthy').length

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tight">Performance Overview</h2>
        <p className="text-muted-foreground">Snapshot of your Amazon PPC performance and detected waste.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ad Spend</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${DASHBOARD_STATS.totalSpend.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-red-500" /> +12.5% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ad Sales</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${DASHBOARD_STATS.totalSales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-green-500" /> +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average ACOS</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{DASHBOARD_STATS.avgAcos}%</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingDown className="w-3 h-3 text-green-500" /> -2.4% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-accent/50 bg-accent/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Est. Wasted Spend</CardTitle>
            <AlertCircle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">${DASHBOARD_STATS.estimatedWaste.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across {wasteCount} keywords
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Spending Efficiency</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[200px] flex items-center justify-center text-muted-foreground">
              [ Spend vs Sales Chart Placeholder ]
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Waste Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_KEYWORDS.filter(k => k.alertType !== 'Healthy').slice(0, 3).map((kw) => (
                <div key={kw.id} className="flex items-center gap-4 rounded-lg border p-3">
                   <div className={cn(
                    "p-2 rounded-full",
                    kw.alertType === 'Wasted' ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-600"
                  )}>
                    <AlertCircle className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{kw.keywordText}</p>
                    <p className="text-xs text-muted-foreground">{kw.alertType} • ${kw.spend} spend</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
