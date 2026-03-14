"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processPpcData = exports.startPpcImport = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const tasks_1 = require("@google-cloud/tasks");
const audit_1 = require("./audit");
// Ensure Firebase Admin is initialized
if (admin.apps.length === 0) {
    admin.initializeApp();
}
const tasksClient = new tasks_1.CloudTasksClient();
const LOCATION = "us-central1"; // Must match the queue's location
const QUEUE = "ppc-import-queue";
/**
 * A callable function that starts a large PPC import process.
 * It breaks the work into smaller chunks and enqueues them as tasks.
 */
exports.startPpcImport = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "Authentication is required.");
    }
    const { amazonAccountId } = data;
    if (!amazonAccountId) {
        throw new functions.https.HttpsError("invalid-argument", "amazonAccountId is required.");
    }
    const projectId = process.env.GCP_PROJECT;
    const taskHandlerUrl = `https://${LOCATION}-${projectId}.cloudfunctions.net/processPpcData`;
    // In a real app, you would fetch a list of campaigns, ad groups, or keywords to process.
    // For this example, we'll simulate a list of items to process.
    const itemsToProcess = [
        { type: "campaign", id: "campaign_1" },
        { type: "campaign", id: "campaign_2" },
        { type: "adGroup", id: "adgroup_1" },
    ];
    // --- AUDIT LOGGING ---
    await (0, audit_1.logAuditEvent)(context.auth.uid, 'user', 'startPpcImport', { amazonAccountId, itemCount: itemsToProcess.length });
    // ---------------------
    const queuePath = tasksClient.queuePath(projectId, LOCATION, QUEUE);
    const tasks = itemsToProcess.map(item => {
        const payload = {
            amazonAccountId,
            item,
            processedAt: new Date().toISOString(),
        };
        return {
            httpRequest: {
                httpMethod: "POST",
                url: taskHandlerUrl,
                body: Buffer.from(JSON.stringify(payload)).toString("base64"),
                headers: {
                    "Content-Type": "application/json",
                },
            },
            scheduleTime: {
                seconds: Date.now() / 1000 + 10 // Add a 10-second buffer
            }
        };
    });
    try {
        await Promise.all(tasks.map(task => tasksClient.createTask({ parent: queuePath, task })));
        return { success: true, message: `Successfully enqueued ${tasks.length} tasks.` };
    }
    catch (error) {
        console.error("Error creating tasks:", error);
        throw new functions.https.HttpsError("internal", "Failed to enqueue tasks.", error);
    }
});
/**
 * An HTTP-triggered function that processes a single PPC data chunk from the task queue.
 */
exports.processPpcData = functions.https.onRequest(async (req, res) => {
    try {
        const payload = req.body;
        console.log(`Processing item: ${payload.item.type} - ${payload.item.id} for account ${payload.amazonAccountId}`);
        // In a real app, you would use the `fetchWithRetry` utility to get data from the Amazon Ads API
        // and then write the results to Firestore.
        // Example: 
        // const data = await fetchWithRetry(...);
        // await admin.firestore().collection("ppc_data").add({ ...data, ...payload });
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log("Finished processing item.");
        res.status(200).send("Task processed successfully.");
    }
    catch (error) {
        console.error("Error processing task:", error);
        res.status(500).send("Error processing task.");
    }
});
//# sourceMappingURL=importer.js.map