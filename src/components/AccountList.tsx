
'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import { db } from '@/lib/firebase/firebase';
import { collection, query, where, onSnapshot, Timestamp } from 'firebase/firestore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface AmazonAccount {
  id: string;
  accountName: string;
  status: 'active' | 'inactive' | 'syncing';
  createdAt: Timestamp;
}

export function AccountList() {
  const { userProfile } = useUser();
  const [accounts, setAccounts] = useState<AmazonAccount[]>([]);

  useEffect(() => {
    if (userProfile?.agencyId) {
      const q = query(collection(db, 'amazon_accounts'), where('agencyId', '==', userProfile.agencyId));
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const accountsData: AmazonAccount[] = [];
        querySnapshot.forEach((doc) => {
          accountsData.push({ id: doc.id, ...doc.data() } as AmazonAccount);
        });
        setAccounts(accountsData);
      });

      return () => unsubscribe();
    }
  }, [userProfile]);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Account Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Connected On</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {accounts.map((account) => (
          <TableRow key={account.id}>
            <TableCell className="font-medium">{account.accountName}</TableCell>
            <TableCell>
              <Badge 
                variant={account.status === 'active' ? 'default' : account.status === 'syncing' ? 'secondary' : 'destructive'}
              >
                {account.status}
              </Badge>
            </TableCell>
            <TableCell>{new Date(account.createdAt.seconds * 1000).toLocaleDateString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
