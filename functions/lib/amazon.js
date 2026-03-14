"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.syncAmazonAdsData = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const error_1 = require("./error");
// Ensure Firebase Admin is initialized
if (admin.apps.length === 0) {
    admin.initializeApp();
}
const db = admin.firestore();
const MAX_RETRIES = 5;
const INITIAL_BACKOFF_MS = 1000;
/**
 * A utility function to introduce a delay.
 * @param {number} ms - The number of milliseconds to wait.
 * @returns {Promise<void>} - A promise that resolves after the delay.
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
/**
 * Fetches a URL with retry logic and exponential backoff.
 * Especially useful for handling API rate limits (HTTP 429).
 *
 * @param {string} url - The URL to fetch.
 * @param {RequestInit} options - The options for the fetch request.
 * @param {number} retries - The number of retries left.
 * @returns {Promise<Response>} - A promise that resolves with the fetch response.
 */
async function fetchWithRetry(url, options, retries = MAX_RETRIES) {
    try {
        const response = await fetch(url, options);
        if (response.status === 429 && retries > 0) {
            const attempt = MAX_RETRIES - retries + 1;
            const backoffTime = INITIAL_BACKOFF_MS * (2 ** attempt) + Math.random() * 1000;
            console.warn(`Rate limit exceeded. Retrying in ${backoffTime.toFixed(0)}ms... (Attempt ${attempt}/${MAX_RETRIES})`);
            await delay(backoffTime);
            return fetchWithRetry(url, options, retries - 1);
        }
        if (!response.ok) {
            console.error(`API request failed with status ${response.status}: ${await response.text()}`);
        }
        return response;
    }
    catch (error) {
        if (retries > 0) {
            const attempt = MAX_RETRIES - retries + 1;
            const backoffTime = INITIAL_BACKOFF_MS * (2 ** attempt) + Math.random() * 1000;
            console.warn(`Request failed with error: ${error}. Retrying in ${backoffTime.toFixed(0)}ms... (Attempt ${attempt}/${MAX_RETRIES})`);
            await delay(backoffTime);
            return fetchWithRetry(url, options, retries - 1);
        }
        console.error("API request failed after multiple retries.", error);
        throw error;
    }
}
/**
 * A sample Cloud Function to fetch data from the Amazon Ads API for a given account.
 * This function is a template and would need to be adapted for a real use case.
 *
 * @param {object} data - The data passed to the function.
 * @param {string} data.amazonAccountId - The ID of the Amazon account to fetch data for.
 * @param {functions.https.CallableContext} context - The context of the function call.
 * @returns {Promise<{status: string, message: string, data?: any}>} - A promise that resolves with the result.
 */
exports.syncAmazonAdsData = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "The function must be called while authenticated.");
    }
    const { amazonAccountId } = data;
    if (!amazonAccountId) {
        throw new functions.https.HttpsError("invalid-argument", "The function must be called with an 'amazonAccountId'.");
    }
    const callerUid = context.auth.uid;
    try {
        const callerDoc = await db.collection("users").doc(callerUid).get();
        const callerData = callerDoc.data();
        if (!callerData) {
            throw new functions.https.HttpsError("not-found", "Caller user profile not found.");
        }
        const amazonAccountDoc = await db.collection("amazon_accounts").doc(amazonAccountId).get();
        const amazonAccountData = amazonAccountDoc.data();
        if (!amazonAccountData || amazonAccountData.agencyId !== callerData.agencyId) {
            throw new functions.https.HttpsError("permission-denied", "You can only access Amazon accounts within your own agency.");
        }
        // --- Step 1: Get a new Access Token using the Refresh Token ---
        const accessToken = `FAKE_ACCESS_TOKEN_${Math.random().toString(36).substring(2)}`;
        console.log(`Successfully obtained a new access token for account ${amazonAccountId}.`);
        // --- Step 2: Make API Request with Retry Logic ---
        const apiUrl = `https://advertising-api.amazon.com/v2/campaigns`;
        const apiOptions = {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Amazon-Advertising-API-ClientId': process.env.AMAZON_CLIENT_ID,
            },
        };
        console.log(`Fetching campaigns for account ${amazonAccountId}...`);
        const response = await fetchWithRetry(apiUrl, apiOptions);
        if (!response.ok) {
            const errorText = await response.text();
            (0, error_1.logError)('syncAmazonAdsData-api-fail', { amazonAccountId, uid: callerUid, status: response.status }, errorText);
            throw new functions.https.HttpsError("aborted", `Amazon API request failed with status ${response.status}: ${errorText}`);
        }
        const campaigns = await response.json();
        console.log(`Successfully fetched ${campaigns.length} campaigns.`);
        return {
            status: "success",
            message: `Successfully synced data for Amazon account ${amazonAccountId}.`,
            data: campaigns
        };
    }
    catch (error) {
        console.error("Error syncing Amazon Ads data:", error);
        if (!(error instanceof functions.https.HttpsError)) {
            (0, error_1.logError)('syncAmazonAdsData-unexpected', { amazonAccountId, uid: callerUid }, error);
        }
        if (error instanceof functions.https.HttpsError) {
            throw error;
        }
        throw new functions.https.HttpsError("internal", "An unexpected error occurred while syncing data.");
    }
});
//# sourceMappingURL=amazon.js.map