/**
 * Payload schemas and a small JSON-API helper.
 *
 * The contact form, careers form and newsletter no longer use this file: they
 * write to Firestore through `src/lib/submissions.ts`. Only the chatbot still
 * posts here.
 */

// Chatbot Session Summary or Offline Ticket
export interface IChatTicketPayload {
  sessionId: string;
  timestamp: string;
  userEmail?: string;
  conversationHistory: Array<{ role: 'user' | 'assistant'; text: string }>;
}

export const sendEmailViaBackendAPI = async <T>(
  endpoint: '/api/v1/chatbot',
  payload: T
): Promise<{ success: boolean; error?: string }> => {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // Firebase Hosting rewrites unknown paths to index.html with a 200, so a
    // plain `response.ok` would report success for an endpoint that does not
    // exist. Only a JSON response counts as a real API answer.
    const isJson = (response.headers.get('content-type') || '').includes('application/json');

    if (!response.ok || !isJson) {
      const errorData = isJson ? await response.json().catch(() => ({})) : {};
      throw new Error(errorData.message || `API Error: ${response.status}`);
    }

    return { success: true };
  } catch (error) {
    console.error("Backend API Error:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to connect to server." };
  }
};
