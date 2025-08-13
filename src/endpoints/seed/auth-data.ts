import type { Payload } from 'payload'

export const seedAuthData = async (payload: Payload): Promise<void> => {
  // Seed Permissions first
  const permissions = [
    // User management permissions
    {
      permissionName: 'users.create',
      description: 'Create new users',
      resource: 'users',
      action: 'create',
    },
    {
      permissionName: 'users.read',
      description: 'View user information',
      resource: 'users',
      action: 'read',
    },
    {
      permissionName: 'users.update',
      description: 'Update user information',
      resource: 'users',
      action: 'update',
    },
    {
      permissionName: 'users.delete',
      description: 'Delete users',
      resource: 'users',
      action: 'delete',
    },
    {
      permissionName: 'users.manage',
      description: 'Full user management access',
      resource: 'users',
      action: 'manage',
    },

    // Question management permissions
    {
      permissionName: 'questions.create',
      description: 'Create new questions',
      resource: 'questions',
      action: 'create',
    },
    {
      permissionName: 'questions.read',
      description: 'View questions',
      resource: 'questions',
      action: 'read',
    },
    {
      permissionName: 'questions.update',
      description: 'Update questions',
      resource: 'questions',
      action: 'update',
    },
    {
      permissionName: 'questions.delete',
      description: 'Delete questions',
      resource: 'questions',
      action: 'delete',
    },
    {
      permissionName: 'questions.publish',
      description: 'Publish questions',
      resource: 'questions',
      action: 'publish',
    },

    // Subject management permissions
    {
      permissionName: 'subjects.create',
      description: 'Create new subjects',
      resource: 'subjects',
      action: 'create',
    },
    {
      permissionName: 'subjects.read',
      description: 'View subjects',
      resource: 'subjects',
      action: 'read',
    },
    {
      permissionName: 'subjects.update',
      description: 'Update subjects',
      resource: 'subjects',
      action: 'update',
    },
    {
      permissionName: 'subjects.delete',
      description: 'Delete subjects',
      resource: 'subjects',
      action: 'delete',
    },

    // Practice session permissions
    {
      permissionName: 'practice-sessions.create',
      description: 'Create practice sessions',
      resource: 'practice-sessions',
      action: 'create',
    },
    {
      permissionName: 'practice-sessions.read',
      description: 'View practice sessions',
      resource: 'practice-sessions',
      action: 'read',
    },
    {
      permissionName: 'practice-sessions.update',
      description: 'Update practice sessions',
      resource: 'practice-sessions',
      action: 'update',
    },

    // Mock exam permissions
    {
      permissionName: 'mock-exams.create',
      description: 'Create mock exams',
      resource: 'mock-exams',
      action: 'create',
    },
    {
      permissionName: 'mock-exams.read',
      description: 'View mock exams',
      resource: 'mock-exams',
      action: 'read',
    },
    {
      permissionName: 'mock-exams.grade',
      description: 'Grade mock exams',
      resource: 'mock-exams',
      action: 'grade',
    },

    // Study plan permissions
    {
      permissionName: 'study-plans.create',
      description: 'Create study plans',
      resource: 'study-plans',
      action: 'create',
    },
    {
      permissionName: 'study-plans.read',
      description: 'View study plans',
      resource: 'study-plans',
      action: 'read',
    },
    {
      permissionName: 'study-plans.update',
      description: 'Update study plans',
      resource: 'study-plans',
      action: 'update',
    },

    // Progress tracking permissions
    {
      permissionName: 'progress-tracking.read',
      description: 'View progress tracking',
      resource: 'progress-tracking',
      action: 'read',
    },
    {
      permissionName: 'progress-tracking.view-reports',
      description: 'View detailed progress reports',
      resource: 'progress-tracking',
      action: 'view-reports',
    },

    // Study group permissions
    {
      permissionName: 'study-groups.create',
      description: 'Create study groups',
      resource: 'study-groups',
      action: 'create',
    },
    {
      permissionName: 'study-groups.read',
      description: 'View study groups',
      resource: 'study-groups',
      action: 'read',
    },
    {
      permissionName: 'study-groups.moderate',
      description: 'Moderate study groups',
      resource: 'study-groups',
      action: 'moderate',
    },

    // Discussion forum permissions
    {
      permissionName: 'discussion-forums.create',
      description: 'Create forum posts',
      resource: 'discussion-forums',
      action: 'create',
    },
    {
      permissionName: 'discussion-forums.read',
      description: 'View forum posts',
      resource: 'discussion-forums',
      action: 'read',
    },
    {
      permissionName: 'discussion-forums.moderate',
      description: 'Moderate forum posts',
      resource: 'discussion-forums',
      action: 'moderate',
    },

    // Content report permissions
    {
      permissionName: 'content-reports.create',
      description: 'Report content issues',
      resource: 'content-reports',
      action: 'create',
    },
    {
      permissionName: 'content-reports.read',
      description: 'View content reports',
      resource: 'content-reports',
      action: 'read',
    },
    {
      permissionName: 'content-reports.moderate',
      description: 'Moderate content reports',
      resource: 'content-reports',
      action: 'moderate',
    },

    // Analytics permissions
    {
      permissionName: 'analytics.read',
      description: 'View analytics data',
      resource: 'analytics',
      action: 'read',
    },
    {
      permissionName: 'analytics.export',
      description: 'Export analytics data',
      resource: 'analytics',
      action: 'export',
    },

    // System permissions
    {
      permissionName: 'system.manage',
      description: 'Full system administration',
      resource: 'system',
      action: 'manage',
    },
  ]

  const createdPermissions = []
  for (const permission of permissions) {
    try {
      const existingPermission = await payload.find({
        collection: 'permissions',
        where: { permissionName: { equals: permission.permissionName } },
      })

      if (existingPermission.docs.length === 0) {
        const created = await payload.create({
          collection: 'permissions',
          data: permission as any, // Type assertion to bypass strict typing during seed
        })
        createdPermissions.push(created)
        console.log(`Created permission: ${permission.permissionName}`)
      }
    } catch (error) {
      console.error(`Error creating permission ${permission.permissionName}:`, error)
    }
  }

  // Seed Roles
  const roles = [
    {
      roleName: 'super-admin',
      description: 'Super administrator with full system access',
      isActive: true,
    },
    {
      roleName: 'admin',
      description: 'Administrator with content management access',
      isActive: true,
    },
    {
      roleName: 'teacher',
      description: 'Teacher with content creation and student management access',
      isActive: true,
    },
    {
      roleName: 'student',
      description: 'Student with access to practice materials and exams',
      isActive: true,
    },
    {
      roleName: 'moderator',
      description: 'Moderator with content moderation access',
      isActive: true,
    },
  ]

  const createdRoles = []
  for (const role of roles) {
    try {
      const existingRole = await payload.find({
        collection: 'roles',
        where: { roleName: { equals: role.roleName } },
      })

      if (existingRole.docs.length === 0) {
        const created = await payload.create({
          collection: 'roles',
          data: role,
        })
        createdRoles.push(created)
        console.log(`Created role: ${role.roleName}`)
      }
    } catch (error) {
      console.error(`Error creating role ${role.roleName}:`, error)
    }
  }

  // Seed Role-Permission relationships
  const rolePermissionMappings = [
    // Super Admin - all permissions
    {
      roleName: 'super-admin',
      permissions: permissions.map((p) => p.permissionName),
    },
    // Admin - most permissions except system management
    {
      roleName: 'admin',
      permissions: [
        'users.create',
        'users.read',
        'users.update',
        'users.delete',
        'questions.create',
        'questions.read',
        'questions.update',
        'questions.delete',
        'questions.publish',
        'subjects.create',
        'subjects.read',
        'subjects.update',
        'subjects.delete',
        'mock-exams.create',
        'mock-exams.read',
        'mock-exams.grade',
        'progress-tracking.read',
        'progress-tracking.view-reports',
        'content-reports.read',
        'content-reports.moderate',
        'analytics.read',
        'analytics.export',
      ],
    },
    // Teacher - content creation and student management
    {
      roleName: 'teacher',
      permissions: [
        'users.read',
        'users.update',
        'questions.create',
        'questions.read',
        'questions.update',
        'subjects.read',
        'mock-exams.create',
        'mock-exams.read',
        'mock-exams.grade',
        'study-plans.create',
        'study-plans.read',
        'study-plans.update',
        'progress-tracking.read',
        'progress-tracking.view-reports',
        'study-groups.create',
        'study-groups.read',
        'study-groups.moderate',
        'discussion-forums.create',
        'discussion-forums.read',
        'discussion-forums.moderate',
        'content-reports.read',
      ],
    },
    // Student - basic access to practice and study materials
    {
      roleName: 'student',
      permissions: [
        'users.read',
        'users.update',
        'questions.read',
        'subjects.read',
        'practice-sessions.create',
        'practice-sessions.read',
        'practice-sessions.update',
        'mock-exams.read',
        'study-plans.create',
        'study-plans.read',
        'study-plans.update',
        'progress-tracking.read',
        'study-groups.create',
        'study-groups.read',
        'discussion-forums.create',
        'discussion-forums.read',
        'content-reports.create',
      ],
    },
    // Moderator - content moderation focus
    {
      roleName: 'moderator',
      permissions: [
        'users.read',
        'questions.read',
        'questions.update',
        'subjects.read',
        'study-groups.read',
        'study-groups.moderate',
        'discussion-forums.read',
        'discussion-forums.moderate',
        'content-reports.read',
        'content-reports.moderate',
      ],
    },
  ]

  // Create role-permission relationships
  for (const mapping of rolePermissionMappings) {
    try {
      // Find the role
      const roleResult = await payload.find({
        collection: 'roles',
        where: { roleName: { equals: mapping.roleName } },
      })

      if (roleResult.docs.length > 0) {
        const role = roleResult.docs[0]

        for (const permissionName of mapping.permissions) {
          // Find the permission
          const permissionResult = await payload.find({
            collection: 'permissions',
            where: { permissionName: { equals: permissionName } },
          })

          if (permissionResult.docs.length > 0) {
            const permission = permissionResult.docs[0]

            // Check if relationship already exists
            const existingRelation = await payload.find({
              collection: 'role-permissions',
              where: {
                and: [{ role: { equals: role.id } }, { permission: { equals: permission.id } }],
              },
            })

            if (existingRelation.docs.length === 0) {
              await payload.create({
                collection: 'role-permissions',
                data: {
                  role: role.id,
                  permission: permission.id,
                },
              })
              console.log(`Assigned permission ${permissionName} to role ${mapping.roleName}`)
            }
          }
        }
      }
    } catch (error) {
      console.error(`Error creating role-permission mapping for ${mapping.roleName}:`, error)
    }
  }

  console.log('Auth data seeding completed!')
}
