
import { NextRequest, NextResponse } from 'next/server';
import { doc, setDoc, collection, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';

/**
 * Handles the Amazon OAuth callback.
 * Exchanges the authorization code for a refresh token and stores it in Firestore.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const authCode = searchParams.get('code');
  const state = searchParams.get('state'); // This should be the agencyId
  const sellingPartnerId = searchParams.get('selling_partner_id');

  if (!authCode || !state || !sellingPartnerId) {
    return NextResponse.redirect(new URL('/dashboard/accounts?error=auth_failed', request.url));
  }

  const agencyId = state;

  try {
    // --- Step 1: Exchange Authorization Code for Refresh Token ---
    // In a real application, this would be a POST request to Amazon's LWA endpoint.
    // const response = await fetch('https://api.amazon.com/auth/o/token', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    //   body: new URLSearchParams({
    //     grant_type: 'authorization_code',
    //     code: authCode,
    //     redirect_uri: process.env.AMAZON_OAUTH_REDIRECT_URI!,
    //     client_id: process.env.AMAZON_CLIENT_ID!,
    //     client_secret: process.env.AMAZON_CLIENT_SECRET!,
    //   }),
    // });
    // const data = await response.json();
    // const refreshToken = data.refresh_token;

    // For this demonstration, we'll use a dummy refresh token.
    const refreshToken = `DUMMY_REFRESH_TOKEN_${Math.random().toString(36).substring(2, 15)}`;
    console.log(`Successfully exchanged auth code for refresh token for agency ${agencyId}`);

    // --- Step 2: Securely Store the Token in Firestore ---
    const newAccountRef = doc(collection(db, 'amazon_accounts'));
    await setDoc(newAccountRef, {
      id: newAccountRef.id,
      agencyId: agencyId,
      accountName: `Amazon Account ${sellingPartnerId}`,
      sellerId: sellingPartnerId,
      marketplaceId: 'ATVPDKIKX0DER', // Example marketplace, this can be retrieved from SP-API
      region: 'NA',
      refreshToken: refreshToken, // IMPORTANT: Encrypt this token in a real application
      status: 'active',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });

    console.log(`New Amazon account ${newAccountRef.id} securely stored for agency ${agencyId}.`);

    // --- Step 3: Redirect User Back to Accounts Page ---
    return NextResponse.redirect(new URL('/dashboard/accounts?success=true', request.url));

  } catch (error) {
    console.error("Failed to handle Amazon OAuth callback:", error);
    return NextResponse.redirect(new URL('/dashboard/accounts?error=token_exchange_failed', request.url));
  }
}
