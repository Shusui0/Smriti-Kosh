import React from 'react'
import { AccessibilityProvider } from '@/context/AccessibilityContext'

interface AccessibilityWrapperProps {
  children: React.ReactNode
}

export const AccessibilityWrapper: React.FC<AccessibilityWrapperProps> = ({ children }) => {
  return (
    <AccessibilityProvider>
      {children}
    </AccessibilityProvider>
  )
}

export default AccessibilityWrapper
