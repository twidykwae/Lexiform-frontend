const Button = ({ children, variant = "primary", size = "md", className = "", ...props }) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"

  const variants = {
    primary: "bg-lightbrown-600 text-white hover:bg-lightbrown-700 focus:ring-lightbrown-500 shadow-sm hover:shadow-md",
    secondary: "bg-white text-lightbrown-600 hover:bg-lightbrown-50 focus:ring-lightbrown-500 border border-lightbrown-200 shadow-sm",
    outline: "border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-500 shadow-sm",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
