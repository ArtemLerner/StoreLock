import Fastify from 'fastify';
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from '@fastify/type-provider-zod';
import pg from 'pg';
import { HealthSchema } from '@app/shared';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 3030,
});

const app = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);
pool.on('error', (err) => app.log.error(err));


app.get('/health', {
  schema: { response: { 200: HealthSchema, 503: HealthSchema } },
}, async (request, reply) => {
  try {
    await pool.query('SELECT 1');
    return { status: 'ok' as const };
  } catch (err) {
    request.log.error(err);
    return reply.code(503).send({ status: 'error' });
  }
});

await app.listen({ port: 3030, host: '0.0.0.0' });
