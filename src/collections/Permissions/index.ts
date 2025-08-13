import type { CollectionConfig } from 'payload'

import { superAdminAccess, adminAccess } from '../../access/roleBasedAccess'

export const Permissions: CollectionConfig = {
  slug: 'permissions',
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
    defaultColumns: ['permissionName', 'resource', 'action', 'description'],
    useAsTitle: 'permissionName',
  },
  fields: [
    {
      name: 'permissionName',
      type: 'text',
      required: true,
      unique: true,
      label: 'Permission Name',
      validate: (val: string | null | undefined) => {
        if (val && !/^[a-zA-Z0-9_.-]+$/.test(val)) {
          return 'Permission name can only contain letters, numbers, dots, hyphens, and underscores'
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
      name: 'resource',
      type: 'select',
      label: 'Resource',
      required: true,
      options: [
        { label: 'Users', value: 'users' },
        { label: 'Questions', value: 'questions' },
        { label: 'Subjects', value: 'subjects' },
        { label: 'Topics', value: 'topics' },
        { label: 'Practice Sessions', value: 'practice-sessions' },
        { label: 'Mock Exams', value: 'mock-exams' },
        { label: 'Study Plans', value: 'study-plans' },
        { label: 'Progress Tracking', value: 'progress-tracking' },
        { label: 'Study Groups', value: 'study-groups' },
        { label: 'Achievements', value: 'achievements' },
        { label: 'Discussion Forums', value: 'discussion-forums' },
        { label: 'Notifications', value: 'notifications' },
        { label: 'Payments', value: 'payments' },
        { label: 'Content Reports', value: 'content-reports' },
        { label: 'Analytics', value: 'analytics' },
        { label: 'Resources', value: 'resources' },
        { label: 'System', value: 'system' },
      ],
    },
    {
      name: 'action',
      type: 'select',
      label: 'Action',
      required: true,
      options: [
        { label: 'Create', value: 'create' },
        { label: 'Read', value: 'read' },
        { label: 'Update', value: 'update' },
        { label: 'Delete', value: 'delete' },
        { label: 'Publish', value: 'publish' },
        { label: 'Unpublish', value: 'unpublish' },
        { label: 'Manage', value: 'manage' },
        { label: 'View Reports', value: 'view-reports' },
        { label: 'Export', value: 'export' },
        { label: 'Import', value: 'import' },
        { label: 'Moderate', value: 'moderate' },
        { label: 'Grade', value: 'grade' },
        { label: 'Assign', value: 'assign' },
      ],
    },
  ],
  timestamps: true,
  hooks: {
    beforeValidate: [
      ({ data }) => {
        // Auto-generate permission name if not provided
        if (!data?.permissionName && data?.resource && data?.action) {
          data.permissionName = `${data.resource}.${data.action}`
        }
        return data
      },
    ],
  },
}
