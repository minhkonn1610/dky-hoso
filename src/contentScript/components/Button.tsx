import { LoadingIcon } from './Icon'

export const Button = ({
  className,
  children,
  onClick,
  isLoading,
  title,
  icon,
  noLoadingIcon,
}: any) => {
  return (
    <button
      disabled={isLoading}
      title={title}
      onClick={onClick}
      className={`flex-shrink-0 inline-flex items-center py-2 px-3 text-sm justify-center font-medium text-center text-white bg-blue-600 rounded-lg hover:bg-blue-800 focus:ring-0 focus:outline-none focus:ring-blue-300 border border-blue-700 hover:border-blue-800 gap-2 select-none disabled:bg-gray-300 disabled:text-gray-500 disabled:border-gray-400 disabled:hover:bg-gray-300 cursor-pointer ${className}`}
    >
      {isLoading && !noLoadingIcon ? <LoadingIcon /> : icon}
      {children}
    </button>
  )
}
