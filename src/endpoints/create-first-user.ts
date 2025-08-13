import type { PayloadHandler } from 'payload'

export const createFirstUser: PayloadHandler = async (req) => {
  try {
    // Parse the request body
    if (!req.json) {
      return Response.json({ error: 'Invalid request format' }, { status: 400 })
    }

    const body = await req.json()
    const { email, password, fullName } = body

    // Validate required fields
    if (!email || !password || !fullName) {
      return Response.json(
        {
          error: 'Missing required fields: email, password, fullName',
        },
        { status: 400 },
      )
    }

    // Check if any users already exist
    const userCount = await req.payload.count({
      collection: 'users',
    })

    if (userCount.totalDocs > 0) {
      return Response.json(
        {
          error: 'First user already exists. Use regular registration.',
        },
        { status: 400 },
      )
    }

    // Create the first user (no role assignment needed for first user)
    const user = await req.payload.create({
      collection: 'users',
      data: {
        email,
        password,
        fullName,
        subscriptionType: body.subscriptionType || 'premium',
        preferredLanguage: body.preferredLanguage || 'english',
        region: body.region || 'greater-accra',
        schoolName: body.schoolName || 'WASSCE Admin',
        phoneNumber: body.phoneNumber,
        dateOfBirth: body.dateOfBirth,
        offlineModeEnabled: body.offlineModeEnabled || false,
        // No role assignment - first user gets admin privileges through other means
      },
    })

    // Remove password from response
    const { password: _, ...userResponse } = user

    console.log('🎉 First user created successfully!')

    return Response.json(
      {
        message: 'First user created successfully with admin privileges',
        user: userResponse,
        note: 'As the first user, you have full admin access to the system.',
      },
      { status: 201 },
    )
  } catch (error: unknown) {
    console.error('Error creating first user:', error)

    if (error instanceof Error && error.message?.includes('duplicate key')) {
      return Response.json(
        {
          error: 'User with this email already exists',
        },
        { status: 400 },
      )
    }

    return Response.json(
      {
        error: 'Internal server error',
        details:
          process.env.NODE_ENV === 'development' && error instanceof Error
            ? error.message
            : undefined,
      },
      { status: 500 },
    )
  }
}
