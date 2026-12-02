export function validateRequired(value) {
  const regex = /\S/;
  return regex.test(value);
}

export function validateNumber(value) {
  const regex = /^\d+(\.\d+)?$/;
  return regex.test(value);
}

export function validateUrl(value) {
  const regex = /^https?:\/\/.+\..+/;
  return regex.test(value);
}
