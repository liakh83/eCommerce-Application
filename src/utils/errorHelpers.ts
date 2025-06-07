export const extractErrorMessage = (err: unknown): string => {
  if (
    typeof err === 'object' &&
    err !== null &&
    'data' in err &&
    typeof (err as { data?: unknown }).data === 'object' &&
    (err as { data?: { message?: unknown } }).data?.message &&
    typeof (err as { data?: { message?: unknown } }).data?.message === 'string'
  ) {
    return (err as { data: { message: string } }).data.message;
  }
  return 'Problem with update';
};
