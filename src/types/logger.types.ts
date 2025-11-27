/**
 * Logger Types
 * Type definitions for logging system
 */

/**
 * Log level type
 */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

/**
 * Log context type
 */
export type LogContext = Record<string, unknown>

/**
 * Logger options interface
 */
export interface LoggerOptions {
  namespace?: string
  minLevel?: LogLevel
  isDevelopment?: boolean
}

/**
 * Logger instance interface
 */
export interface ILogger {
  debug(message: string, error?: Error, context?: LogContext): void
  info(message: string, error?: Error, context?: LogContext): void
  warn(message: string, error?: Error, context?: LogContext): void
  error(message: string, error?: Error, context?: LogContext): void
  logError(error: Error, source: string, context?: LogContext): void
  child(namespace: string): ILogger
  setDevelopment(isDevelopment: boolean): void
  setMinLevel(level: LogLevel): void
}
