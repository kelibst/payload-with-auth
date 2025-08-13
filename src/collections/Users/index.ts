import type { CollectionConfig } from 'payload'

import {
  publicRegistrationAccess,
  authenticatedAccess,
  adminAccess,
  userProfileAccess,
} from '../../access/roleBasedAccess'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: async ({ req }) => {
      const result = await adminAccess({ req })
      return typeof result === 'boolean' ? result : false
    },
    create: publicRegistrationAccess, // Public registration with validation
    delete: async ({ req }) => {
      const result = await adminAccess({ req })
      return typeof result === 'boolean' ? result : false
    },
    read: authenticatedAccess, // Authenticated users can read user data
    update: async ({ req }) => {
      const result = await userProfileAccess({ req })
      return typeof result === 'boolean' ? result : result // userProfileAccess can return Where objects
    },
  },
  admin: {
    defaultColumns: ['fullName', 'email', 'schoolName', 'subscriptionType', 'role'],
    useAsTitle: 'fullName',
  },
  auth: {
    tokenExpiration: 7200, // 2 hours
    verify: false, // Disable email verification for now
    maxLoginAttempts: 5,
    lockTime: 600000, // 10 minutes
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      required: true,
      label: 'Full Name',
    },
    {
      name: 'phoneNumber',
      type: 'text',
      label: 'Phone Number',
      validate: (val: string | null | undefined) => {
        if (val && !/^[\+]?[0-9\s\-\(\)]+$/.test(val)) {
          return 'Please enter a valid phone number'
        }
        return true
      },
    },
    {
      name: 'schoolName',
      type: 'text',
      label: 'School Name',
    },
    {
      name: 'region',
      type: 'select',
      label: 'Region',
      options: [
        { label: 'Greater Accra', value: 'greater-accra' },
        { label: 'Ashanti', value: 'ashanti' },
        { label: 'Western', value: 'western' },
        { label: 'Central', value: 'central' },
        { label: 'Eastern', value: 'eastern' },
        { label: 'Volta', value: 'volta' },
        { label: 'Northern', value: 'northern' },
        { label: 'Upper East', value: 'upper-east' },
        { label: 'Upper West', value: 'upper-west' },
        { label: 'Brong Ahafo', value: 'brong-ahafo' },
        { label: 'Western North', value: 'western-north' },
        { label: 'Ahafo', value: 'ahafo' },
        { label: 'Bono', value: 'bono' },
        { label: 'Bono East', value: 'bono-east' },
        { label: 'Oti', value: 'oti' },
        { label: 'North East', value: 'north-east' },
        { label: 'Savannah', value: 'savannah' },
      ],
    },
    {
      name: 'dateOfBirth',
      type: 'date',
      label: 'Date of Birth',
      validate: (val: Date | null | undefined) => {
        if (val) {
          const birthDate = new Date(val)
          const today = new Date()
          const age = today.getFullYear() - birthDate.getFullYear()
          if (age < 13 || age > 100) {
            return 'Age must be between 13 and 100 years'
          }
        }
        return true
      },
    },
    {
      name: 'subscriptionType',
      type: 'select',
      label: 'Subscription Type',
      defaultValue: 'free',
      options: [
        { label: 'Free', value: 'free' },
        { label: 'Premium', value: 'premium' },
        { label: 'School', value: 'school' },
      ],
    },
    {
      name: 'role',
      type: 'relationship',
      relationTo: 'roles',
      label: 'Role',
      admin: {
        description:
          'User role - defines permissions and access levels. Only admins can modify roles.',
      },
      access: {
        // Only admins can change user roles during updates
        update: async ({ req }) => {
          const result = await adminAccess({ req })
          return typeof result === 'boolean' ? result : false
        },
      },
    },
    {
      name: 'preferredLanguage',
      type: 'select',
      label: 'Preferred Language',
      defaultValue: 'english',
      options: [
        { label: 'English', value: 'english' },
        { label: 'Twi', value: 'twi' },
        { label: 'Ga', value: 'ga' },
        { label: 'Ewe', value: 'ewe' },
        { label: 'Fante', value: 'fante' },
        { label: 'Dagbani', value: 'dagbani' },
      ],
    },
    {
      name: 'offlineModeEnabled',
      type: 'checkbox',
      label: 'Enable Offline Mode',
      defaultValue: false,
    },
    {
      name: 'lastActive',
      type: 'date',
      label: 'Last Active',
      admin: {
        readOnly: true,
      },
      hooks: {
        beforeChange: [
          ({ req }) => {
            // Update last active timestamp on any user update
            if (req.user) {
              return new Date()
            }
          },
        ],
      },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        // Set default student role for new users if no role specified
        if (operation === 'create' && !data.role) {
          try {
            const studentRole = await req.payload.find({
              collection: 'roles',
              where: {
                roleName: { equals: 'student' },
              },
              limit: 1,
            })

            if (studentRole.docs.length > 0) {
              data.role = studentRole.docs[0].id
            }
          } catch (error) {
            console.error('Error setting default role:', error)
          }
        }

        return data
      },
    ],
    afterChange: [
      async ({ doc, operation }) => {
        // Log user creation
        if (operation === 'create') {
          console.log(`New user created: ${doc.email} (${doc.fullName})`)
        }
      },
    ],
  },
  timestamps: true,
}
