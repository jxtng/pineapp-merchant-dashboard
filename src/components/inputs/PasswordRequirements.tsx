import { BsCheck2Circle, BsXCircle } from "react-icons/bs";

interface Requirement {
  label: string;
  isValid: boolean;
}

interface PasswordRequirementsProps {
  password: string;
}

export const PasswordRequirements = ({
  password,
}: PasswordRequirementsProps) => {
  const requirements: Requirement[] = [
    {
      label: "At least 8 characters",
      isValid: password.length >= 8,
    },
    {
      label: "At least one uppercase letter",
      isValid: /[A-Z]/.test(password),
    },
    {
      label: "At least one lowercase letter",
      isValid: /[a-z]/.test(password),
    },
    {
      label: "At least one number",
      isValid: /\d/.test(password),
    },
    {
      label: "At least one special character (@$!%*?&_)",
      isValid: /^[^#]*[@$!%*?&_][^#]*$/.test(password),
    },
  ];

  return (
    <div className="mt-1 text-sm">
      {requirements.map((requirement, index) => (
        <div key={index} className="flex items-center gap-2 mb-1">
          {requirement.isValid ? (
            <BsCheck2Circle className="text-green-500" />
          ) : (
            <BsXCircle className="text-gray-300" />
          )}
          <span
            className={requirement.isValid ? "text-green-500" : "text-gray-500"}
          >
            {requirement.label}
          </span>
        </div>
      ))}
    </div>
  );
};
