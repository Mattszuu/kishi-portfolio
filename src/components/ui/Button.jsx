const Button = ({ children, variant = 'primary', onClick, className = '', ...props }) => {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';

  return (
    <button className={`${baseClass} ${className}`} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
