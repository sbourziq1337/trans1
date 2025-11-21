import fastify from 'fastify';
import cors from '@fastify/cors';
import {routes} from './src/routes/routes';
import 'dotenv/config';
import LimitRquest from "@fastify/rate-limit"
import { env } from 'process';

export const server = fastify({logger: {level: 'info', file: "logsFastfy/logsFastfy.log"}});

server.register(cors, {
  origin: ['http://localhost:5173'],
  credentials: true
})

server .register(LimitRquest , {
  max: 30,
  timeWindow: '1 minute'
})

async function start() {
  try {
    await server.register(routes);
    const address = await server.listen({ port: 3000, host: '0.0.0.0' });
    console.log(`🚀 Server running at ${address}`);
  } catch (err) {
    console.error('Error starting server:', err);
    server.log.error(err);
    process.exit(1);
  }
}


start();