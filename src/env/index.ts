import { z } from 'zod'

const environmentSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  PORT: z.coerce.number(),
  JWT_SECRET: z.string(),
})

const _env = environmentSchema.safeParse(process.env)

if (_env.success === false) {
  console.error('nvalid environments variables.', _env.error.format())
  throw new Error('Invalid environments variables.')
}

export const env = _env.data
