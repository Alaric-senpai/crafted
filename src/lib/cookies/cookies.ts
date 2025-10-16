'use server'
import { cookies } from 'next/headers';
import { CookieOptions } from './types';



export const DEFAULT_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 60 * 60 * 24 * 30, // 30 days
};

/**
 * Cookie management utilities for server-side operations
 */
export class CookieManager {
  /**
   * Set a cookie with default options
   */
  static async set(
    name: string,
    value: string,
    options: CookieOptions = {}
  ): Promise<void> {
    const cookieStore = await cookies();
    const finalOptions = { ...DEFAULT_COOKIE_OPTIONS, ...options };
    
     cookieStore.set(name, value, finalOptions);
  }

  /**
   * Get a cookie value
   */
  static async get(name: string): Promise<string | undefined> {
    const cookieStore = await cookies();
    const cookie = cookieStore.get(name);
    return cookie?.value;
  }

  /**
   * Delete a cookie
   */
  static async delete(name: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(name);
  }

  /**
   * Check if a cookie exists
   */
  static async has(name: string): Promise<boolean> {
    const cookieStore = await cookies();
    return cookieStore.has(name);
  }

  /**
   * Get all cookies
   */
  static async getAll(): Promise<{ [key: string]: string }> {
    const cookieStore = await cookies();
    const all = cookieStore.getAll();
    return all.reduce((acc, cookie) => {
      acc[cookie.name] = cookie.value;
      return acc;
    }, {} as { [key: string]: string });
  }
}

/**
 * Session-specific cookie operations
 */
export class SessionCookies {
  static readonly SESSION_COOKIE = 'appwrite-session';
  static readonly USER_PREFS_COOKIE = 'user-preferences';
  static readonly THEME_COOKIE = 'theme';

  /**
   * Set session cookie
   */
  static async setSession(sessionId: string): Promise<void> {
    await CookieManager.set(this.SESSION_COOKIE, sessionId, {
      maxAge: 60 * 60 * 24 * 30, // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
    });
  }

  /**
   * Get session cookie
   */
  static async getSession(): Promise<string | undefined> {
    return await CookieManager.get(this.SESSION_COOKIE);
  }

  /**
   * Delete session cookie
   */
  static async clearSession(): Promise<void> {
    await CookieManager.delete(this.SESSION_COOKIE);
  }

  /**
   * Set user preferences
   */
  static async setUserPreferences(preferences: object): Promise<void> {
    await CookieManager.set(
      this.USER_PREFS_COOKIE, 
      JSON.stringify(preferences),
      {
        maxAge: 60 * 60 * 24 * 365, // 1 year
        httpOnly: false, // Allow client access for preferences
      }
    );
  }

  /**
   * Get user preferences
   */
  static async getUserPreferences<T = any>(): Promise<T | null> {
    const prefs = await CookieManager.get(this.USER_PREFS_COOKIE);
    if (!prefs) return null;
    
    try {
      return JSON.parse(prefs) as T;
    } catch {
      return null;
    }
  }

  /**
   * Set theme preference
   */
  static async setTheme(theme: 'light' | 'dark' | 'system'): Promise<void> {
    await CookieManager.set(this.THEME_COOKIE, theme, {
      maxAge: 60 * 60 * 24 * 365, // 1 year
      httpOnly: false, // Allow client access
    });
  }

  /**
   * Get theme preference
   */
  static async getTheme(): Promise<'light' | 'dark' | 'system' | null> {
    const theme = await CookieManager.get(this.THEME_COOKIE);
    return theme as 'light' | 'dark' | 'system' | null;
  }
}

