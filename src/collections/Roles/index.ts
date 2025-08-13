import type { CollectionConfig } from 'payload'

import { superAdminAccess, adminAccess } from '../../access/roleBasedAccess'

export const Roles: CollectionConfig = {
  slug: 'roles',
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
    defaultColumns: ['roleName', 'description', 'isActive'],
    useAsTitle: 'roleName',
  },
  fields: [
    {
      name: 'roleName',
      type: 'text',
      required: true,
      unique: true,
      label: 'Role Name',
      validate: (val: string | null | undefined) => {
        if (val && !/^[a-zA-Z0-9_-]+$/.test(val)) {
          return 'Role name can only contain letters, numbers, hyphens, and underscores'
        }
        return true
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      required: true,
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Is Active',
      defaultValue: true,
    },
    {
      name: 'permissions',
      type: 'text',
      label: 'Permissions',
      admin: {
        description:
          'Permissions assigned to this role - will be converted to relationship after role-permissions collection is created',
        readOnly: true,
      },
    },
  ],
  timestamps: true,
  hooks: {
    beforeValidate: [
      ({ data }) => {
        // Convert role name to lowercase and replace spaces with hyphens
        if (data?.roleName) {
          data.roleName = data.roleName.toLowerCase().replace(/\s+/g, '-')
        }
        return data
      },
    ],
  },
}
