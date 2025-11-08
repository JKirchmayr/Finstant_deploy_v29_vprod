/**
 * Feature Access Configuration
 * 
 * This file controls which users have access to specific features based on their email addresses.
 * Add email addresses to the ALLOWED_EMAILS array to grant access to all features.
 */

// List of email addresses with access to all features
export const ALLOWED_EMAILS: string[] = [
  'ryanhill00101@gmail.com',
]

/**
 * Feature flags configuration
 * Each feature can have its own access control
 */
export const FEATURES = {
  GENERATE_TABLE: 'generate-table',
  // Add more features here as needed
} as const

export type FeatureName = typeof FEATURES[keyof typeof FEATURES]

/**
 * Check if an email has access to all features
 * @param email - User's email address
 * @returns boolean indicating if the user has feature access
 */
export function hasFeatureAccess(email: string | null | undefined): boolean {
  if (!email) return false
  return ALLOWED_EMAILS.includes(email.toLowerCase())
}

/**
 * Check if an email has access to a specific feature
 * @param email - User's email address
 * @param feature - Feature name to check
 * @returns boolean indicating if the user has access to the feature
 */
export function hasAccessToFeature(
  email: string | null | undefined,
  feature: FeatureName
): boolean {
  // For now, all features use the same access list
  // This can be extended in the future to have feature-specific lists
  return hasFeatureAccess(email)
}

