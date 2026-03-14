
import * as admin from "firebase-admin";
import { faker } from "@faker-js/faker";

// Initialize Firebase Admin SDK
const serviceAccount = require("../serviceAccountKey.json"); // <---- IMPORTANT: Replace with your service account key path

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const AGENCY_ID = "your_agency_id"; // <---- IMPORTANT: Replace with a valid agency ID from your agencies collection
const AMAZON_ACCOUNT_ID = "your_amazon_account_id"; // <---- IMPORTANT: Replace with a valid Amazon account ID

const generateRandomMetrics = () => {
    const spend = faker.number.float({ min: 10, max: 500 });
    const sales = faker.number.float({ min: 0, max: 1000 });
    const clicks = faker.number.int({ min: 5, max: 500 });
    const impressions = faker.number.int({ min: 100, max: 10000 });
    const orders = faker.number.int({ min: 0, max: 50 });
    const acos = sales > 0 ? (spend / sales) * 100 : 0;

    return { spend, sales, clicks, impressions, orders, acos };
};

const generateDemoData = async () => {
    console.log('Starting demo data generation...');

    const batch = db.batch();

    for (let i = 0; i < 10; i++) {
        const campaignId = `demo_campaign_${i + 1}`;
        const campaignRef = db.collection('amazon_accounts').doc(AMAZON_ACCOUNT_ID).collection('campaigns').doc(campaignId);
        batch.set(campaignRef, {
            id: campaignId,
            amazonAccountId: AMAZON_ACCOUNT_ID,
            agencyId: AGENCY_ID,
            name: `Demo Campaign ${i + 1}`,
            status: faker.helpers.arrayElement(['enabled', 'paused', 'archived']),
        });

        for (let j = 0; j < 3; j++) {
            const adGroupId = `demo_adgroup_${i + 1}_${j + 1}`;
            const adGroupRef = campaignRef.collection('ad_groups').doc(adGroupId);
            batch.set(adGroupRef, {
                id: adGroupId,
                campaignId: campaignId,
                amazonAccountId: AMAZON_ACCOUNT_ID,
                agencyId: AGENCY_ID,
                name: `Demo Ad Group ${j + 1}`,
            });

            for (let k = 0; k < 20; k++) {
                const keywordId = `demo_keyword_${i + 1}_${j + 1}_${k + 1}`;
                const keywordRef = adGroupRef.collection('keywords').doc(keywordId);
                batch.set(keywordRef, {
                    id: keywordId,
                    adGroupId: adGroupId,
                    campaignId: campaignId,
                    amazonAccountId: AMAZON_ACCOUNT_ID,
                    agencyId: AGENCY_ID,
                    keywordText: faker.lorem.words({ min: 2, max: 4 }),
                    status: faker.helpers.arrayElement(['enabled', 'paused']),
                    ...generateRandomMetrics(),
                });
            }
        }
    }

    await batch.commit();
    console.log('Demo data generation complete!');
};

generateDemoData().catch(console.error);
