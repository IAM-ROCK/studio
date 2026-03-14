
import * as admin from "firebase-admin";

if (admin.apps.length === 0) {
  admin.initializeApp();
}

const db = admin.firestore();

/**
 * Defines the structure for an audit log event.
 */
interface AuditEvent {
  timestamp: admin.firestore.FieldValue; // Should be serverTimestamp()
  actor: { id: string; type: 'user' | 'system' };
  action: string;
  details: Record<string, any>;
}

/**
 * Writes a structured event to the 'audit_logs' collection in Firestore.
 *
 * @param {string} actorId - The ID of the user or system performing the action.
 * @param {'user' | 'system'} actorType - The type of the actor.
 * @param {string} action - A string identifying the action (e.g., 'startPpcImport').
 * @param {Record<string, any>} details - An object containing context-specific details.
 * @returns {Promise<admin.firestore.DocumentReference>} - A promise that resolves with the log's document reference.
 */
export async function logAuditEvent(
  actorId: string,
  actorType: 'user' | 'system',
  action: string,
  details: Record<string, any>
): Promise<admin.firestore.DocumentReference> {
  
  const auditEntry: AuditEvent = {
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
    actor: { id: actorId, type: actorType },
    action,
    details,
  };

  return db.collection("audit_logs").add(auditEntry);
}
