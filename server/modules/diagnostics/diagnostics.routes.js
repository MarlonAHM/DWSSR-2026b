import express from 'express';
import { testLogs, testException, testRejection } from './diagnostics.controller.js';

const diagnosticsRouter = express.Router();

// Test de niveles de log
// GET /test-logs
diagnosticsRouter.get('/test-logs', testLogs);
// Prueba de manejo de exceptions y rejections

// Prueba de exceptions
// GET /test-exception
diagnosticsRouter.get('/test-exception', testException);
// Prueba de la rejection
// GET /test-rejection
diagnosticsRouter.get('/test-rejection', testRejection);
export default diagnosticsRouter;
