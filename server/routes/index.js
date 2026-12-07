import homeRouter from '../modules/home/home.routes.js';
import diagnosticsRouter from '../modules/diagnostics/diagnostics.routes.js';
import usersRouter from '../modules/users/users.routes.js';

// eslint-disable-next-line import-x/prefer-default-export
export function addRoutes(app) {
  app.use('/', homeRouter);
  app.use('/users', usersRouter);

  if (process.env.NODE_ENV !== 'production') {
    app.use('/', diagnosticsRouter);
  }
}
