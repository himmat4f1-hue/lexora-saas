import { sign, verify } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'refresh-secret';

export const generateTokens = (userId: string, expiresIn: string = '7d') => {
  const accessToken = sign(
    { sub: userId },
    JWT_SECRET,
    { expiresIn }
  );

  const refreshToken = sign(
    { sub: userId },
    JWT_REFRESH_SECRET,
    { expiresIn: '30d' }
  );

  return {
    accessToken,
    refreshToken,
    expiresIn
  };
};

export const verifyAccessToken = (token: string) => {
  return verify(token, JWT_SECRET);
};

export const verifyRefreshToken = (token: string) => {
  return verify(token, JWT_REFRESH_SECRET);
};
