/**
 * Helper Types
 * Type definitions for helper utilities
 */

/**
 * Retry error interface
 */
export interface RetryError extends Error {
  retryable?: boolean
  statusCode?: number
  code?: string | number
  cause?: {
    code?: string | number
  }
}

/**
 * Retry options interface
 */
export interface RetryOptions {
  maxAttempts?: number
  initialDelay?: number
  maxDelay?: number
  backoffMultiplier?: number
  onRetry?: (error: Error, attempt: number) => void
}

/**
 * Timeout options interface
 */
export interface TimeoutOptions {
  timeoutMs: number
  timeoutMessage?: string
}

/**
 * Retry and timeout options interface
 */
export interface RetryAndTimeoutOptions extends RetryOptions, TimeoutOptions {}

/**
 * Async function type
 */
export type AsyncFunction<T> = () => Promise<T>

/**
 * Retry result type
 */
export interface RetryResult<T> {
  success: boolean
  data?: T
  error?: Error
  attempts: number
  totalDuration: number
}
