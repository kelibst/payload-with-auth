import type { Access } from 'payload'
import { hasPermission, hasRole, hasAnyRole } from './hasPermission'

/**
 * Allow anyone (no authentication required) - USE WITH CAUTION
 */
export const anyoneAccess: Access = () => {
  return true
}

/**
 * Require authentication (any logged-in user)
 */
export const authenticatedAccess: Access = ({ req }) => {
  return !!req.user
}

/**
 * Public registration access - allows account creation with validation
 */
export const publicRegistrationAccess: Access = async ({ req }) => {
  // Allow creation if no user is logged in (public registration)
  // or if admin is creating user
  if (!req.user) {
    return true // Public registration
  }

  // If logged in user, check if they're admin
  return await hasAnyRole(req, ['super-admin', 'admin'])
}

/**
 * Access control for administrators and super admins
 * Also grants access to the first user (ID 1) regardless of role
 */
export const adminAccess: Access = async ({ req }) => {
  // First user (ID 1) always has admin access
  if (req.user && req.user.id === 1) {
    return true
  }

  return await hasAnyRole(req, ['super-admin', 'admin'])
}

/**
 * Access control for super admins only
 * Also grants access to the first user (ID 1) regardless of role
 */
export const superAdminAccess: Access = async ({ req }) => {
  // First user (ID 1) always has super admin access
  if (req.user && req.user.id === 1) {
    return true
  }

  return await hasRole(req, 'super-admin')
}

/**
 * Access control for teachers and above (admin, super-admin)
 */
export const teacherAccess: Access = async ({ req }) => {
  return await hasAnyRole(req, ['super-admin', 'admin', 'teacher'])
}

/**
 * Access control for students and above (all authenticated users)
 */
export const studentAccess: Access = async ({ req }) => {
  return await hasAnyRole(req, ['super-admin', 'admin', 'teacher', 'student'])
}

/**
 * Access control for moderators and above
 */
export const moderatorAccess: Access = async ({ req }) => {
  return await hasAnyRole(req, ['super-admin', 'admin', 'moderator'])
}

/**
 * Permission-based access control factory
 * @param permissionName - The permission required for access
 */
export const createPermissionAccess = (permissionName: string): Access => {
  return async ({ req }) => {
    return await hasPermission(req, permissionName)
  }
}

/**
 * Access control that requires any of the specified permissions
 * @param permissionNames - Array of permissions, user needs at least one
 */
export const createAnyPermissionAccess = (permissionNames: string[]): Access => {
  return async ({ req }) => {
    for (const permissionName of permissionNames) {
      if (await hasPermission(req, permissionName)) {
        return true
      }
    }
    return false
  }
}

/**
 * Access control that allows users to only access their own data
 */
export const ownDataAccess: Access = async ({ req }) => {
  if (!req.user) {
    return false
  }

  // Admin and super-admin can access all data
  if (await hasAnyRole(req, ['super-admin', 'admin'])) {
    return true
  }

  // Regular users can only access their own data
  return {
    user: {
      equals: req.user.id,
    },
  }
}

/**
 * Access control for user profile updates - users can update their own profile,
 * admins can update any profile
 */
export const userProfileAccess: Access = async ({ req }) => {
  if (!req.user) {
    return false
  }

  // Admin and super-admin can update any user
  if (await hasAnyRole(req, ['super-admin', 'admin'])) {
    return true
  }

  // Users can update their own profile
  return {
    id: {
      equals: req.user.id,
    },
  }
}

/**
 * Access control for content creation - requires appropriate permissions
 */
export const contentCreateAccess: Access = async ({ req }) => {
  return (
    (await hasPermission(req, 'questions.create')) ||
    (await hasPermission(req, 'subjects.create')) ||
    (await hasAnyRole(req, ['super-admin', 'admin', 'teacher']))
  )
}

/**
 * Access control for content reading - most users can read content
 */
export const contentReadAccess: Access = ({ req }) => {
  // Most authenticated users can read content
  return !!req.user
}

/**
 * Access control for content management - requires admin or content permissions
 */
export const contentManageAccess: Access = async ({ req }) => {
  return (
    (await hasAnyRole(req, ['super-admin', 'admin'])) ||
    (await hasPermission(req, 'questions.update')) ||
    (await hasPermission(req, 'questions.delete'))
  )
}

/**
 * Access control for analytics and reports
 */
export const analyticsAccess: Access = async ({ req }) => {
  return (
    (await hasPermission(req, 'analytics.read')) ||
    (await hasAnyRole(req, ['super-admin', 'admin', 'teacher']))
  )
}

/**
 * Access control for payment-related operations
 */
export const paymentAccess: Access = async ({ req }) => {
  return (
    (await hasPermission(req, 'payments.manage')) ||
    (await hasAnyRole(req, ['super-admin', 'admin']))
  )
}

/**
 * Access control for system configuration
 */
export const systemAccess: Access = async ({ req }) => {
  return (await hasPermission(req, 'system.manage')) || (await hasRole(req, 'super-admin'))
}
