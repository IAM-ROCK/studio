
'use client';

import withAuth from "@/components/withAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AccountList } from '@/components/AccountList';
import { useUser } from "@/contexts/UserContext";

const AMAZON_OAUTH_URL = 'https://sellercentral.amazon.com/apps/authorize/consent';
const APPLICATION_ID = process.env.NEXT_PUBLIC_AMAZON_APP_ID || 'amzn1.sellerapps.app.00000000-0000-0000-0000-000000000000'; // Replace with your App ID
const REDIRECT_URI = process.env.NEXT_PUBLIC_AMAZON_OAUTH_REDIRECT_URI || 'http://localhost:3000/api/amazon/callback';

function AccountsPage() {
  const { userProfile } = useUser();

  const handleLoginWithAmazon = () => {
    if (!userProfile?.agencyId) {
      alert('You must be part of an agency to connect an account.');
      return;
    }

    const state = userProfile.agencyId;
    // The version parameter is required for MWS apps, but not for SP-API apps.
    // const version = 'beta'; 

    const url = `${AMAZON_OAUTH_URL}?application_id=${APPLICATION_ID}&state=${state}&redirect_uri=${REDIRECT_URI}`;
    window.location.href = url;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Amazon Accounts</h2>
          <p className="text-muted-foreground">Connect and manage your Amazon Seller Central accounts.</p>
        </div>
        <Button onClick={handleLoginWithAmazon}>Connect with Amazon</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Connected Accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <AccountList />
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(AccountsPage);
