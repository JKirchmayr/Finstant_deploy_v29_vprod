'use client'

import { useMemo } from 'react'
import { useAuth } from './useAuth'
import { hasAccessToFeature, FEATURES, type FeatureName } from '@/config/feature-access'

/**
 * Hook to check if the current user has access to specific features
 * @returns Object with feature access flags and a general check function
 */
export function useFeatureAccess() {
  const { user, loading } = useAuth()
  
  const userEmail = user?.email

  // Memoize feature access checks
  const canAccessGenerateTable = useMemo(
    () => hasAccessToFeature(userEmail, FEATURES.GENERATE_TABLE),
    [userEmail]
  )

  // General function to check access to any feature
  const canAccessFeature = (feature: FeatureName): boolean => {
    return hasAccessToFeature(userEmail, feature)
  }

  return {
    loading,
    canAccessGenerateTable,
    canAccessFeature,
  }
}

