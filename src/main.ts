// Imports
import { createApp } from './app.js'

// Variables
export const { app } = createApp() // Exportamos la app para tests
const PORT = Number(process.env['PORT']) || 3001

// Running server solo si no estamos en test
if (process.env['NODE_ENV'] !== 'test') {
  app.listen({ port: PORT }, () => {
    console.log(
      [
        `API Server started on PORT :${PORT}`,
        'Press CTRL-C to stop',
        '',
        'Index:',
        `http://localhost:${PORT}/`,
        '',
      ].join('\n')
    )
  })
}
