"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logError = logError;
const functions = require("firebase-functions");
/**
 * Logs a structured error message using the Firebase Functions logger.
 *
 * @param {string} action - The action that was being performed when the error occurred.
 * @param {Record<string, any>} details - An object containing context-specific error details.
 * @param {any} error - The actual error object or message.
 */
function logError(action, details, error) {
    functions.logger.error(`Error during action: ${action}`, {
        details,
        error: error instanceof Error ? { message: error.message, stack: error.stack } : error,
    });
}
//# sourceMappingURL=error.js.map