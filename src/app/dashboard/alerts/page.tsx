
'use client';

import { useEffect, useState } from 'react';
import withAuth from "@/components/withAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Filter, Calendar } from "lucide-react";
import { useUser } from '@/contexts/UserContext';
import { db } from '@/lib/firebase/firebase';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';

interface Keyword {
  id: string;
  keywordText: string;
  campaignName: string;
  adGroupName: string;
  spend: number;
  sales: number;
  acos: number;
  alertType: string;
  status: string;
}

function WasteAlertsPage() {
  const { userProfile } = useUser();
  const [keywords, setKeywords] = useState<Keyword[]>([]);

  useEffect(() => {
    if (userProfile?.agencyId) {
      const q = query(collection(db, 'keywords'), where('agencyId', '==', userProfile.agencyId));
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const keywordsData: Keyword[] = [];
        querySnapshot.forEach((doc) => {
          keywordsData.push({ id: doc.id, ...doc.data() } as Keyword);
        });
        setKeywords(keywordsData);
      });

      return () => unsubscribe();
    }
  }, [userProfile]);

  const handlePause = async (id: string) => {
    const keywordRef = doc(db, 'keywords', id);
    await updateDoc(keywordRef, {
      status: 'paused'
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Waste Alerts</h2>
          <p className="text-muted-foreground">Review and take action on keywords with wasted spend.</p>
        </div>
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter Alerts
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Wasted</DropdownMenuItem>
              <DropdownMenuItem>High Risk</DropdownMenuItem>
              <DropdownMenuItem>Poor Conversion</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            Date Range
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Keyword Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Keyword</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Ad Group</TableHead>
                <TableHead className="text-right">Spend</TableHead>
                <TableHead className="text-right">Sales</TableHead>
                <TableHead className="text-right">ACOS</TableHead>
                <TableHead className="text-center">Alert Type</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keywords.map((kw) => (
                <TableRow key={kw.id}>
                  <TableCell className="font-medium">{kw.keywordText}</TableCell>
                  <TableCell>{kw.campaignName}</TableCell>
                  <TableCell>{kw.adGroupName}</TableCell>
                  <TableCell className="text-right">${kw.spend.toFixed(2)}</TableCell>
                  <TableCell className="text-right">${kw.sales.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{kw.acos}%</TableCell>
                  <TableCell className="text-center">
                    <Badge 
                      variant={kw.alertType === 'Wasted' ? 'destructive' : (kw.alertType === 'High Risk' || kw.alertType === 'Poor Conversion') ? 'secondary' : 'default'}
                    >
                      {kw.alertType}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handlePause(kw.id)} 
                      disabled={kw.status === 'paused'}
                    >
                      {kw.status === 'paused' ? 'Paused' : 'Pause'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(WasteAlertsPage);
