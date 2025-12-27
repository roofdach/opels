/**
 * Reusable text component with customizable styling
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Text content
 * @param {string} [props.className] - Additional CSS classes
 */
const Text = ({ children, className = "" }) => {
  return (
    <p className={`text-base text-gray-300 ${className}`.trim()}>
      {children}
    </p>
  );
};

export default Text;
