const Button = ({
  onClick,
  label,
  type = "button",
  variant = "primary",
  props,
}) => {
  const base =
    "px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 focus:outline-none";

  const variants = {
    primary:
      "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:scale-105 hover:shadow-purple-500/40",
    secondary:
      "bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-600",
    outline:
      "bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]}`}
      {...props}
    >
      {label}
    </button>
  );
};

export default Button;
