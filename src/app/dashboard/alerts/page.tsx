
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MOCK_KEYWORDS } from "@/lib/mock-data"
import { Search, Filter, Download, ArrowRight, BrainCircuit } from "lucide-react"

export default function WasteAlertsPage() {
  const alerts = MOCK_KEYWORDS.filter(k => k.alertType !== 'Healthy')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-bold tracking-tight">Waste Alerts</h2>
          <p className="text-muted-foreground">Actionable insights to cut unnecessary ad spend.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Export Report
          </Button>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
            <BrainCircuit className="w-4 h-4" /> Generate New Recommendations
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search keywords or campaigns..." className="pl-9" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" /> More Filters
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Identified Wasted Keywords</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Keyword / Campaign</TableHead>
                <TableHead>Spend</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Alert Type</TableHead>
                <TableHead>Recommended Action</TableHead>
                <TableHead className="pr-6"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((kw) => (
                <TableRow key={kw.id}>
                  <TableCell className="pl-6">
                    <div>
                      <div className="font-medium">{kw.keywordText}</div>
                      <div className="text-xs text-muted-foreground">{kw.campaignName}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-semibold text-primary">${kw.spend.toFixed(2)}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs">
                      <div>Clicks: {kw.clicks}</div>
                      <div>Orders: {kw.orders}</div>
                      <div className={kw.acos > 50 ? "text-red-500" : ""}>ACOS: {kw.acos > 0 ? `${kw.acos}%` : '0%'}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      kw.alertType === 'Wasted' ? "destructive" : 
                      kw.alertType === 'High Risk' ? "secondary" : "outline"
                    }>
                      {kw.alertType}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm italic text-muted-foreground line-clamp-2">
                      "{kw.recommendedAction}"
                    </p>
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <Button variant="ghost" size="sm" className="gap-1 text-accent hover:text-accent font-semibold">
                      Take Action <ArrowRight className="w-3 h-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
