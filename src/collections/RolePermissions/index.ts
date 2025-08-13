import type { CollectionConfig } from 'payload'

import { superAdminAccess, adminAccess } from '../../access/roleBasedAccess'

export const RolePermissions: CollectionConfig = {
  slug: 'role-permissions',
  access: {
    admin: async ({ req }) => {
      const result = await superAdminAccess({ req })
      return typeof result === 'boolean' ? result : false
    },
    create: async ({ req }) => {
      const result = await superAdminAccess({ req })
      return typeof result === 'boolean' ? result : false
    },
    delete: async ({ req }) => {
      const result = await superAdminAccess({ req })
      return typeof result === 'boolean' ? result : false
    },
    read: async ({ req }) => {
      const result = await adminAccess({ req })
      return typeof result === 'boolean' ? result : false
    },
    update: async ({ req }) => {
      const result = await superAdminAccess({ req })
      return typeof result === 'boolean' ? result : false
    },
  },
  admin: {
    defaultColumns: ['role', 'permission', 'assignedAt'],
    useAsTitle: 'role',
  },
  fields: [
    {
      name: 'role',
      type: 'relationship',
      relationTo: 'roles',
      required: true,
      label: 'Role',
    },
    {
      name: 'permission',
      type: 'relationship',
      relationTo: 'permissions',
      required: true,
      label: 'Permission',
    },
    {
      name: 'assignedAt',
      type: 'date',
      label: 'Assigned At',
      defaultValue: () => new Date().toISOString(),
      admin: {
        readOnly: true,
      },
    },
  ],
  timestamps: true,
  // Ensure unique role-permission combinations
  indexes: [
    {
      fields: ['role', 'permission'],
      unique: true,
    },
  ],
}
