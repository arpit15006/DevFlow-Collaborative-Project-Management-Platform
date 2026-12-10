import { prisma as defaultPrisma } from '../config/database.js';
import { deactivateAccount } from '../services/users.service.js';
import { sendSuccess } from '../utils/api-response.js';

export function createUsersController({ db = defaultPrisma } = {}) {
  return {
    /** POST /users/me/deactivate: the target is always the authenticated user. */
    async deactivateMe(req, res, next) {
      try {
        const result = await deactivateAccount(db, req.user.id);
        return sendSuccess(res, { message: 'Account deactivated', data: result });
      } catch (error) {
        return next(error);
      }
    },
  };
}

export const usersController = createUsersController();
