# 🧩 Plan de Pruebas - API de Usuarios

## Tester: Gian Luca Caravone

## Objetivo

Validar los endpoints principales del recurso `users` para asegurar su correcto funcionamiento.

## Alcance

Endpoints cubiertos:

- GET /users
- POST /users
- DELETE /users/:id

## Casos de prueba ejecutados

| ID    | Endpoint          | Tipo     | Descripción                      | Datos de entrada                                              | Resultado esperado                       | Resultado obtenido           |
| ----- | ----------------- | -------- | -------------------------------- | ------------------------------------------------------------- | ---------------------------------------- | ---------------------------- |
| TC001 | GET /users        | Positivo | Obtener todos los usuarios       | -                                                             | 200 y lista de usuarios                  | ✅ 200 OK, lista retornada   |
| TC002 | POST /users       | Positivo | Crear usuario válido             | `{ "name": "Gian", "email": "gianlucacaravone@example.com" }` | 201, mensaje “User created successfully” | ✅ Correcto                  |
| TC003 | POST /users       | Negativo | Crear usuario duplicado          | `{ "name": "Gian", "email": "gianlucacaravone@example.com" }` | 409, mensaje “Email already registered”  | ✅ Correcto                  |
| TC004 | POST /users       | Negativo | Crear usuario con email inválido | `{ "name": "Gian", "email": "gian@" }`                        | 400, mensaje “Bad Request”               | ❌ 500 Internal Server Error |
| TC005 | DELETE /users/:id | Borde    | Eliminar usuario inexistente     | id = 999                                                      | 404, “User not found”                    | ✅ Correcto                  |
| TC006 | DELETE /users/:id | Positivo | Eliminar usuario existente       | id = 1                                                        | 200, “User deleted successfully”         | ✅ Correcto                  |

---

## Bugs identificados

BUG-001: Error 500 al enviar email inválido en POST /users.

- Prioridad: Alta
- Severidad: Media
- Endpoint: POST /users
- Descripción: La API devuelve un error 500 cuando se envía un email inválido, en lugar de retornar un error 400 (Bad Request).
- Pasos para reproducir:

1. Enviar request POST /users con el body:

        {
        "name": "Gian",
        "email": "gian@"
        }

2. Ejecutar la request.

- Resultado esperado:

  {
  "success": false,
  "message": "Bad Request",
  "error": "Invalid email format"
  }

> > Status 400.

- Resultado obtenido:

  {
  "success": false,
  "message": "Error",
  "error": "body/email must match pattern \"^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$\""
  }

❌❌ Status 500.

- Evidencia: TC004_POST_invalid_email.png

- Relación con Test Case: TC004

- Responsable: Desarrollador Backend

- Fecha detección: 07/10/2025

- Estado: Abierto

## Evidencia

Se adjuntan capturas en la carpeta `/evidences` con los resultados de las pruebas en Postman.

---

## Conclusión

La API responde correctamente ante su mayoria de escenarios esperados, cumpliendo con las validaciones y el manejo de errores esperados con la excepción de un error 500 al enviar un email inválido.
