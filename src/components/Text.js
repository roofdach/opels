const Text = ({ children, className }) => {
  return <p className={`text-base text-gray-700 ${className}`}>{children}</p>;
};

export default Text;
