import { app } from '../src/main.ts'
import { build } from 'fastify'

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
})
