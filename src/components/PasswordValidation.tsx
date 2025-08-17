import { Check, X } from 'lucide-react';

interface PasswordValidationProps {
  password: string;
}

export const PasswordValidation = ({ password }: PasswordValidationProps) => {
  const validations = [
    {
      label: 'At least 1 lowercase alphabet',
      isValid: /[a-z]/.test(password),
    },
    {
      label: 'At least 1 uppercase alphabet',
      isValid: /[A-Z]/.test(password),
    },
    {
      label: 'At least 6 characters',
      isValid: password.length >= 6,
    },
  ];

  return (
    <div className="space-y-2 mt-2">
      {validations.map((validation, index) => (
        <div key={index} className="flex items-center space-x-2 text-sm">
          {validation.isValid ? (
            <Check size={16} className="text-green-500" />
          ) : (
            <X size={16} className="text-muted-foreground" />
          )}
          <span
            className={
              validation.isValid
                ? 'text-green-500'
                : 'text-muted-foreground'
            }
          >
            {validation.label}
          </span>
        </div>
      ))}
    </div>
  );
};