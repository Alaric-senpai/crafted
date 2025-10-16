'use server'

import { CreateAdminClient } from "../clients"
export const validateSession = async (
    sessionId: string
): Promise<{ valid: boolean; session?: any; user?: any; error?: string }> => {
    if (!sessionId) {
        return { valid: false, error: 'missing-session-id' };
    }

    try {
        const admin = await CreateAdminClient();

        // Fetch the session using the admin client. This will throw if the session
        // does not exist or is invalid.
        const session = await admin.accounts.getSession(sessionId);

        // Try to fetch the user for convenience. This is non-fatal: if the user
        // lookup fails we'll still consider the session valid but include an
        // error message for debugging and return user as null.
        let user: any = null;
        let userLookupError: string | undefined;

        if (session?.userId) {
            try {
                user = await admin.users.get(session.userId);
            } catch (err) {
                user = null;
                userLookupError = (err as Error)?.message ?? String(err);
                console.warn('validateSession: user lookup failed', userLookupError);
            }
        }

        const result: { valid: true; session: any; user?: any; error?: string } = {
            valid: true,
            session,
        };

        if (user) result.user = user;
        if (userLookupError) result.error = userLookupError;

        return result;
    } catch (err) {
        // Appwrite will throw when the session doesn't exist or is invalid
        const message = (err as Error)?.message ?? String(err);
        return { valid: false, error: message };
    }
}