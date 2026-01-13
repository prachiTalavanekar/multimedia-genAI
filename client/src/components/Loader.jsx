const Loader = ({ size = 'large', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'w-6 h-6 border-2',
    medium: 'w-12 h-12 border-3',
    large: 'w-16 h-16 border-4'
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className={`${sizeClasses[size]} border-secondary border-t-transparent rounded-full animate-spin`}></div>
      {text && <p className="mt-4 text-light">{text}</p>}
    </div>
  );
};

export default Loader;
