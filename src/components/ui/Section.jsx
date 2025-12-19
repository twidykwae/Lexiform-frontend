const Section = ({ children, className = "", ...props }) => {
  return (
    <section className={`py-12 ${className}`} {...props}>
      {children}
    </section>
  )
}

export default Section
