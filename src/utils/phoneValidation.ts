export interface PhoneValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
}

/**
 * Validates Indian 10-digit mobile numbers (starting with 6, 7, 8, or 9),
 * optionally prefixed with +91, 91, or 0 and formatted with spaces or hyphens.
 */
export function validateIndianMobile(raw: string): PhoneValidationResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter your mobile number.',
    };
  }

  // Allow only digits, +, spaces, hyphens, parentheses
  if (/[^0-9+\s()-]/.test(trimmed)) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter a valid 10-digit Indian mobile number (optional +91).',
    };
  }

  let digits = trimmed.replace(/\D/g, '');

  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  if (digits.length !== 10 || !/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      normalized: '',
      error: 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9 (or +91 format).',
    };
  }

  if (/^(\d)\1{9}$/.test(digits)) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter an active mobile number so our team can reach you.',
    };
  }

  return {
    valid: true,
    normalized: `+91${digits}`,
  };
}
