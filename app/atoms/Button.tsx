type ButtonProps = {
  onClick?: () => void;
  children: React.ReactNode;
};

export const Button = ({ onClick, children }: ButtonProps) => (
  <button
    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
    onClick={onClick}
  >
    {children}
  </button>
);
