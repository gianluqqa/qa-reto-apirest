import { app } from '../src/main.js'

describe('API Users', () => {
  it('POST /users should create a user', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/users',
      payload: { name: 'Gian', email: 'gian@test.com' }
    })
    expect(res.statusCode).toBe(201)
    expect(JSON.parse(res.body).success).toBe(true)
  })

  it('DELETE /users/:id should fail for non-existent user', async () => {
    const res = await app.inject({
      method: 'DELETE',
      url: '/users/999'
    })
    expect(res.statusCode).toBe(404)
    expect(JSON.parse(res.body).error).toBeDefined()
  })

  it('POST /users should validate email format and reject invalid emails', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/users',
      payload: { name: 'Test User', email: 'invalid-email-format' }
    })
    expect(res.statusCode).toBe(500) // Fastify validation errors return 500
    const body = JSON.parse(res.body)
    expect(body.success).toBe(false)
    expect(body.error).toContain('pattern')
  })

  it('PUT /users/:id should update user successfully', async () => {
    // First create a user
    const createRes = await app.inject({
      method: 'POST',
      url: '/users',
      payload: { name: 'Original Name', email: 'original@test.com' }
    })
    expect(createRes.statusCode).toBe(201)
    const createdUser = JSON.parse(createRes.body).data

    // Then update the user
    const updateRes = await app.inject({
      method: 'PUT',
      url: `/users/${createdUser.id}`,
      payload: { name: 'Updated Name', email: 'updated@test.com' }
    })
    expect(updateRes.statusCode).toBe(200)
    const updatedUser = JSON.parse(updateRes.body).data
    expect(updatedUser.name).toBe('Updated Name')
    expect(updatedUser.email).toBe('updated@test.com')
    expect(updatedUser.id).toBe(createdUser.id)
  })
})
