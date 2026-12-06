export function validateRequired(value) {
  const regex = /\S/;
  return regex.test(value);
}

export function validateNumber(value) {
  const regex = /^\d+(\.\d+)?$/;
  return regex.test(value) && Number(value) > 0;
}

export function validateUrl(value) {
  if (value.trim() === "") return true;

  const regex = /^https?:\/\/.+\..+/;
  return regex.test(value);
}

// validate whole numbers
export function validateInteger(value) {
  const regex = /^\d+$/;
  return regex.test(value);
}
