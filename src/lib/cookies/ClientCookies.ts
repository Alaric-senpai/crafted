import { CookieOptions } from "./types";

/**
 * Client-side cookie utilities
 */
export class ClientCookies {
    /**
     * Set a client-side cookie
     */
    static set(
        name: string,
        value: string,
        options: Partial<CookieOptions> = {}
    ): void {
        if (typeof document === 'undefined') return;

        const expires = options.expires
            ? options.expires.toUTCString()
            : options.maxAge
                ? new Date(Date.now() + options.maxAge * 1000).toUTCString()
                : '';

        const cookieString = [
            `${name}=${encodeURIComponent(value)}`,
            expires && `expires=${expires}`,
            options.path && `path=${options.path}`,
            options.domain && `domain=${options.domain}`,
            options.secure && 'secure',
            options.sameSite && `samesite=${options.sameSite}`,
        ].filter(Boolean).join('; ');

        document.cookie = cookieString;
    }

    /**
     * Get a client-side cookie
     */
    static get(name: string): string | null {
        if (typeof document === 'undefined') return null;

        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);

        if (parts.length === 2) {
            const cookieValue = parts.pop()?.split(';').shift();
            return cookieValue ? decodeURIComponent(cookieValue) : null;
        }

        return null;
    }

    /**
     * Delete a client-side cookie
     */
    static delete(name: string, path: string = '/'): void {
        if (typeof document === 'undefined') return;

        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}`;
    }

    /**
     * Check if a client-side cookie exists
     */
    static has(name: string): boolean {
        return this.get(name) !== null;
    }
}
