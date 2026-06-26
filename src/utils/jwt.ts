import jwt, { JwtPayload } from 'jsonwebtoken';
import { config } from '../config/env';

export interface TokenPayload extends JwtPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  return jwt.sign(
    payload,
    config.jwt.secret,
    {
      expiresIn: config.jwt.expiresIn as jwt.SignOptions['expiresIn'],
    }
  );
};


export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(
    token,
    config.jwt.secret
  ) as TokenPayload;
};