/* eslint-disable react/prop-types */
function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  type = 'button',
  className = '',
  fullWidth = false,
}) {
  const baseStyles =
    'inline-flex items-center gap-2 text-sm font-medium leading-5 rounded-lg transition-opacity disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-spectorly-success text-white hover:opacity-90',
    secondary:
      'bg-spectorly-bg-card border border-spectorly-border text-black hover:opacity-90',
    outline:
      'bg-transparent border-2 border-spectorly-info text-spectorly-info hover:bg-spectorly-info hover:text-white',
    ghost:
      'bg-transparent text-spectorly-info hover:bg-spectorly-primary-light',
  };

  const sizes = {
    small: 'px-3 py-2',
    medium: 'px-4 py-2.5',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
