"use server";

import {
  passwordStrengthFeedback as passwordStrengthFeedbackFlow,
  type PasswordStrengthFeedbackOutput,
} from "./flows/password-strength-feedback";
import {
  generateSecurePassword as generateSecurePasswordFlow,
  type GenerateSecurePasswordInput,
} from "./flows/generate-secure-password";

export async function getPasswordStrength(
  password: string
): Promise<PasswordStrengthFeedbackOutput> {
  if (!password) {
    return {
      strength: "Boş",
      feedback: "Lütfen bir şifre girin.",
    };
  }
  return await passwordStrengthFeedbackFlow({ password });
}

export async function generateSecurePasswordAction(
  input: GenerateSecurePasswordInput
) {
  return await generateSecurePasswordFlow(input);
}
