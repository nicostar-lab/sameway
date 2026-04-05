/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff } from "lucide-react";

const Input = ({
  type,
  placeholder,
  label,
  value,
  onchange,
  pattern,
  onChange,
  name,
  id,
  disabled,
  className,
}) => {
  const inputId = id || name || undefined;
  const changeHandler = onChange || onchange;
  const isPasswordField = type === "password";
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  const displayType = isPasswordField && showPassword ? "text" : type || "text";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col justify-start gap-2 w-full"
    >
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="relative w-full">
        <input
          id={inputId}
          name={name}
          type={displayType}
          placeholder={placeholder}
          value={value}
          pattern={pattern}
          onChange={changeHandler}
          disabled={disabled}
          className={
            "input input-bordered w-full bg-white rounded-lg focus:ring-2 focus:ring-black focus:border-black " +
            (isPasswordField ? "pr-12 " : "") +
            className
          }
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            disabled={disabled}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label={
              showPassword
                ? "Masquer le mot de passe"
                : "Afficher le mot de passe"
            }
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default Input;
