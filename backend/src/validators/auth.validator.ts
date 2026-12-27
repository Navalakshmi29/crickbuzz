import { loginSchema, registerSchema } from '@crickpulse/shared';
import { validate } from './validate.js';

export const validateRegister = validate({ body: registerSchema });
export const validateLogin = validate({ body: loginSchema });
