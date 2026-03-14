
import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from './firebase';

// --- Data Model Interfaces ---

/**
 * Represents an agency account.
 */
interface Agency {
  id: string;
  name: string;
  ownerId: string; // UID of the user who owns the agency
  createdAt: Timestamp;
}

/**
 * Represents a user profile. Linked to an agency.
 */
interface UserProfile {
  id: string;
  email: string;
  agencyId: string; // Foreign key to the 'agencies' collection
  role: 'admin' | 'member';
}

/**
 * Represents a connected Amazon Seller Central account.
 */
interface AmazonAccount {
  id: string;
  agencyId: string; // Foreign key to the 'agencies' collection
  accountName: string;
  region: 'NA' | 'EU' | 'FE'; // North America, Europe, Far East
  sellerId: string;
  marketplaceId: string;
  refreshToken: string; // Encrypted SP-API refresh token
  status: 'active' | 'inactive' | 'syncing';
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Represents an Amazon PPC campaign.
 */
interface Campaign {
  id: string;
  agencyId: string; // Foreign key to the 'agencies' collection
  amazonAccountId: string; // Foreign key to the 'amazon_accounts' collection
  name: string;
  status: 'enabled' | 'paused' | 'archived';
}

/**
 * Represents an Amazon PPC ad group.
 */
interface AdGroup {
  id: string;
  agencyId: string; // Foreign key to the 'agencies' collection
  campaignId: string; // Foreign key to the 'campaigns' collection
  name: string;
}

/**
 * Represents an Amazon PPC keyword.
 */
interface Keyword {
  id: string;
  agencyId: string; // Foreign key to the 'agencies' collection
  adGroupId: string; // Foreign key to the 'ad_groups' collection
  keywordText: string;
  spend: number;
  sales: number;
  acos: number;
  status: 'enabled' | 'paused';
}

/**
 * Represents a waste alert generated for a keyword.
 */
interface WasteAlert {
  id: string;
  agencyId: string; // Foreign key to the 'agencies' collection
  keywordId: string; // Foreign key to the 'keywords' collection
  alertType: 'Wasted' | 'High Risk' | 'Poor Conversion';
  details: string;
  status: 'active' | 'resolved';
  createdAt: Timestamp;
}

/**
 * Seeds the Firestore database with sample data for a given agency.
 * This function is for demonstration and testing purposes.
 * @param agencyId The ID of the agency to seed data for.
 */
export const seedDatabaseForAgency = async (agencyId: string) => {
  console.log(`Starting database seed for agency: ${agencyId}`);

  // 1. Amazon Accounts
  const amazonAccountRef = doc(collection(db, 'amazon_accounts'));
  const amazonAccount: Omit<AmazonAccount, 'id'> = {
    agencyId: agencyId,
    accountName: 'Sample Seller Account',
    region: 'NA',
    sellerId: `SELLER-${Math.random().toString(36).substring(2, 9)}`,
    marketplaceId: 'ATVPDKIKX0DER', // US marketplace
    refreshToken: 'DUMMY_REFRESH_TOKEN', // In a real app, this would be encrypted
    status: 'active',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
  await setDoc(amazonAccountRef, { id: amazonAccountRef.id, ...amazonAccount });
  console.log(`Created Amazon Account: ${amazonAccountRef.id}`);

  // 2. Campaigns
  const campaignRef = doc(collection(db, 'campaigns'));
  const campaign: Campaign = {
    id: campaignRef.id,
    agencyId: agencyId,
    amazonAccountId: amazonAccountRef.id,
    name: 'Sample Campaign - Auto',
    status: 'enabled',
  };
  await setDoc(campaignRef, campaign);
  console.log(`Created Campaign: ${campaign.id}`);

  // 3. Ad Groups
  const adGroupRef = doc(collection(db, 'ad_groups'));
  const adGroup: AdGroup = {
    id: adGroupRef.id,
    agencyId: agencyId,
    campaignId: campaign.id,
    name: 'Sample Ad Group - Broad',
  };
  await setDoc(adGroupRef, adGroup);
  console.log(`Created Ad Group: ${adGroup.id}`);

  // 4. Keywords
  const keywordsToCreate: Omit<Keyword, 'id' | 'agencyId' | 'adGroupId'>[] = [
    { keywordText: 'running shoes for men', spend: 120.55, sales: 80.0, acos: 150.69, status: 'enabled' },
    { keywordText: 'cheap red widgets', spend: 250.00, sales: 0, acos: 0, status: 'enabled' },
    { keywordText: 'premium blue gadget', spend: 75.20, sales: 300.0, acos: 25.07, status: 'enabled' },
  ];

  const keywordPromises = keywordsToCreate.map(async (kw) => {
    const keywordRef = doc(collection(db, 'keywords'));
    const newKeyword: Keyword = {
      id: keywordRef.id,
      agencyId: agencyId,
      adGroupId: adGroup.id,
      ...kw
    };
    await setDoc(keywordRef, newKeyword);
    console.log(`Created Keyword: ${newKeyword.id}`);
    return newKeyword;
  });

  const createdKeywords = await Promise.all(keywordPromises);

  // 5. Waste Alerts
  const wastedKeyword = createdKeywords.find(kw => kw.spend > 0 && kw.sales === 0);
  if (wastedKeyword) {
    const wasteAlertRef = doc(collection(db, 'waste_alerts'));
    const wasteAlert: WasteAlert = {
        id: wasteAlertRef.id,
        agencyId: agencyId,
        keywordId: wastedKeyword.id,
        alertType: 'Wasted',
        details: `Keyword has $${wastedKeyword.spend.toFixed(2)} spend with $0 sales.`,
        status: 'active',
        createdAt: Timestamp.now(),
    };
    await setDoc(wasteAlertRef, wasteAlert);
    console.log(`Created Waste Alert: ${wasteAlert.id}`);
  }

  console.log('Database seeding complete.');
};
