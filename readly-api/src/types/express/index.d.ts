import { User } from '../../types';

declare global {
  namespace Express {
    interface Request {
      authUser?: User;
    }
  }
}

export {};
