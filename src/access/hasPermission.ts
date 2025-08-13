import type { PayloadRequest } from 'payload'

/**
 * Check if a user has a specific permission
 * @param req - The PayloadRequest object
 * @param permissionName - The permission name to check (e.g., 'questions.create')
 * @returns Promise<boolean> - Whether the user has the permission
 */
export const hasPermission = async (
  req: PayloadRequest,
  permissionName: string,
): Promise<boolean> => {
  // If no user is authenticated, deny access
  if (!req.user || !req.user.id) {
    return false
  }

  // First user (ID 1) always has all permissions
  if (req.user.id === 1) {
    return true
  }

  try {
    // Get user with role populated to ensure we have fresh data
    const user = await req.payload.findByID({
      collection: 'users',
      id: req.user.id,
      depth: 2, // Populate role and role permissions
    })

    if (!user || !user.role) {
      return false
    }

    const userRole = user.role

    // Super admin bypass - if user is super admin, allow everything
    if (typeof userRole === 'object' && userRole.roleName === 'super-admin') {
      return true
    }

    let roleId: string | number
    if (typeof userRole === 'object') {
      roleId = userRole.id
    } else {
      roleId = userRole
    }

    // Find all role-permission relationships for this role
    const rolePermissions = await req.payload.find({
      collection: 'role-permissions',
      where: {
        role: {
          equals: roleId,
        },
      },
      depth: 2, // Populate permission details
    })

    // Check if the user has the specific permission
    const hasPermission = rolePermissions.docs.some((rolePermission: Record<string, any>) => {
      const permission = rolePermission.permission
      return (
        permission &&
        permission.permissionName === permissionName &&
        typeof permission.permissionName === 'string'
      )
    })

    return hasPermission
  } catch (error) {
    console.error('Error checking permission:', error)
    return false
  }
}

/**
 * Check if a user has any of the specified permissions
 * @param req - The PayloadRequest object
 * @param permissionNames - Array of permission names to check
 * @returns Promise<boolean> - Whether the user has any of the permissions
 */
export const hasAnyPermission = async (
  req: PayloadRequest,
  permissionNames: string[],
): Promise<boolean> => {
  for (const permissionName of permissionNames) {
    if (await hasPermission(req, permissionName)) {
      return true
    }
  }
  return false
}

/**
 * Check if a user has all of the specified permissions
 * @param req - The PayloadRequest object
 * @param permissionNames - Array of permission names to check
 * @returns Promise<boolean> - Whether the user has all of the permissions
 */
export const hasAllPermissions = async (
  req: PayloadRequest,
  permissionNames: string[],
): Promise<boolean> => {
  for (const permissionName of permissionNames) {
    if (!(await hasPermission(req, permissionName))) {
      return false
    }
  }
  return true
}

/**
 * Check if a user has a specific role
 * @param req - The PayloadRequest object
 * @param roleName - The role name to check
 * @returns Promise<boolean> - Whether the user has the role
 */
export const hasRole = async (req: PayloadRequest, roleName: string): Promise<boolean> => {
  if (!req.user || !req.user.id) {
    return false
  }

  try {
    // Get fresh user data with role populated
    const user = await req.payload.findByID({
      collection: 'users',
      id: req.user.id,
      depth: 1, // Populate role
    })

    if (!user || !user.role) {
      return false
    }

    const userRole = user.role
    if (typeof userRole === 'object' && userRole.roleName) {
      return userRole.roleName === roleName
    }

    return false
  } catch (error) {
    console.error('Error checking role:', error)
    return false
  }
}

/**
 * Check if a user has any of the specified roles
 * @param req - The PayloadRequest object
 * @param roleNames - Array of role names to check
 * @returns Promise<boolean> - Whether the user has any of the roles
 */
export const hasAnyRole = async (req: PayloadRequest, roleNames: string[]): Promise<boolean> => {
  for (const roleName of roleNames) {
    if (await hasRole(req, roleName)) {
      return true
    }
  }
  return false
}
