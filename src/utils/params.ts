import { ApiError } from './ApiError';

export const getParamId = (param: string | string[] | undefined): string => {
  if (!param) {
    throw new ApiError(400, 'Missing ID parameter');
  }
  if (Array.isArray(param)) {
    if (param.length === 0) {
      throw new ApiError(400, 'ID parameter cannot be empty');
    }
    return param[0];
  }
  return param;
};