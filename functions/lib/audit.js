"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logAuditEvent = logAuditEvent;
const admin = require("firebase-admin");
if (admin.apps.length === 0) {
    admin.initializeApp();
}
const db = admin.firestore();
/**
 * Writes a structured event to the 'audit_logs' collection in Firestore.
 *
 * @param {string} actorId - The ID of the user or system performing the action.
 * @param {'user' | 'system'} actorType - The type of the actor.
 * @param {string} action - A string identifying the action (e.g., 'startPpcImport').
 * @param {Record<string, any>} details - An object containing context-specific details.
 * @returns {Promise<admin.firestore.DocumentReference>} - A promise that resolves with the log's document reference.
 */
async function logAuditEvent(actorId, actorType, action, details) {
    const auditEntry = {
        timestamp: admin.firestore.FieldValue.serverTimestamp(),
        actor: { id: actorId, type: actorType },
        action,
        details,
    };
    return db.collection("audit_logs").add(auditEntry);
}
//# sourceMappingURL=audit.js.map