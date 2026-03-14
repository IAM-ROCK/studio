
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { STRIPE_PLANS, StripePlan } from "./config";
import { logError } from "./error";

if (admin.apps.length === 0) {
    admin.initializeApp();
}

const db = admin.firestore();

/**
 * Checks if a user can add a new Amazon account based on their subscription plan.
 *
 * @param {string} userId - The ID of the user.
 * @returns {Promise<boolean>} - True if the user can add another account, false otherwise.
 */
export async function canAddAmazonAccount(userId: string): Promise<boolean> {
    const userDoc = await db.collection("users").doc(userId).get();
    const userData = userDoc.data();

    if (!userData) {
        return false; // User not found
    }

    const plan = (userData.stripePlan as StripePlan) || "starter"; // Default to starter plan
    const planLimits = STRIPE_PLANS[plan];

    const amazonAccountsSnapshot = await db.collection("amazon_accounts").where("userId", "==", userId).get();
    const currentAccountCount = amazonAccountsSnapshot.size;

    return currentAccountCount < planLimits.maxAmazonAccounts;
}

/**
 * A callable function to connect a new Amazon account.
 * It checks if the user has available slots in their plan before adding.
 *
 * @param {object} data - The data passed to the function.
 * @param {string} data.accountName - The name for the new Amazon account.
 * @param {functions.https.CallableContext} context - The context of the function call.
 */
export const connectAmazonAccount = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "Authentication is required.");
    }

    const { accountName } = data;
    if (!accountName) {
        throw new functions.https.HttpsError("invalid-argument", "'accountName' is required.");
    }

    const userId = context.auth.uid;

    try {
        const canAdd = await canAddAmazonAccount(userId);

        if (!canAdd) {
            throw new functions.https.HttpsError("permission-denied", "You have reached the maximum number of Amazon accounts for your plan.");
        }

        // Add the new account to Firestore
        const newAccount = {
            userId,
            name: accountName,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        const docRef = await db.collection("amazon_accounts").add(newAccount);

        return { success: true, accountId: docRef.id };

    } catch (error) {
        if (!(error instanceof functions.https.HttpsError)) {
            logError(
                'connectAmazonAccount-unexpected',
                { userId, accountName },
                error
            );
        }
        // Re-throw the original error
        throw error;
    }
});


/**
 * Sets a custom user role on a Firebase user.
 *
 * @param {object} data - The data passed to the function.
 * @param {string} data.uid - The UID of the user to update.
 * @param {string} data.role - The role to set (e.g., 'admin', 'manager').
 * @param {functions.https.CallableContext} context - The context of the function call.
 * @returns {Promise<{status: string, message: string}>} - A promise that resolves with the result.
 */
export const setUserRole = functions.https.onCall(async (data, context) => {
    // Check if the caller is an admin.
    if (context.auth?.token.role !== 'admin') {
        throw new functions.https.HttpsError('permission-denied', 'Only admins can set user roles.');
    }

    const { uid, role } = data;
    if (!uid || !role) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with a "uid" and "role".');
    }

    try {
        // Set custom user claims on the user.
        await admin.auth().setCustomUserClaims(uid, { role });

        // Update the user's document in Firestore as well.
        await db.collection('users').doc(uid).set({ role }, { merge: true });

        return {
            status: 'success',
            message: `Successfully set user ${uid} to role ${role}.`,
        };
    } catch (error) {
        logError(
            'setUserRole-failed',
            { callerUid: context.auth?.uid, targetUid: uid, role },
            error
        );
        throw new functions.https.HttpsError('internal', 'Unable to set user role.');
    }
});
