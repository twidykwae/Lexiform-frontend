import { useState } from "react"
import Button from "../ui/Button"
import { Menu, X, Scale } from "lucide-react"
import { getCurrentUser, isAuthenticated, logoutUser } from "../../api/auth"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const user = getCurrentUser()
  const authenticated = isAuthenticated()

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "How it Works", href: "#how-it-works" },
    { name: "Generate Contract", href: "/contract-generator" },
    { name: "Pricing", href: "#pricing" },
  ]

  const handleGenerateContract = () => {
    if (authenticated) {
      window.location.href = "/contract-generator"
    } else {
      window.location.href = "/admin/login"
    }
  }

  const handleGetStarted = () => {
    if (authenticated) {
      window.location.href = "/contract-generator"
    } else {
      window.location.href = "/signup"
    }
  }

  const handleLogin = () => {
    window.location.href = "/admin/login"
  }

  const handleLogout = () => {
    logoutUser()
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-lightbrown-600 rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">LexiForm</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={link.name === "Generate Contract" ? (e) => {
                  e.preventDefault()
                  handleGenerateContract()
                } : undefined}
                className="text-slate-600 hover:text-lightbrown-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {authenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-slate-600 font-medium">
                  Welcome, {user?.fullName || user?.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-slate-600 hover:text-lightbrown-600 font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={handleLogin}
                  className="text-slate-600 hover:text-lightbrown-600 font-medium transition-colors"
                >
                  Login
                </button>
                <Button size="sm" onClick={handleGetStarted}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6 text-slate-600" /> : <Menu className="w-6 h-6 text-slate-600" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200 py-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={link.name === "Generate Contract" ? (e) => {
                    e.preventDefault()
                    handleGenerateContract()
                  } : undefined}
                  className="text-slate-600 hover:text-lightbrown-600 font-medium transition-colors px-4 py-2"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col space-y-2 px-4 pt-4 border-t border-slate-200">
                {authenticated ? (
                  <div className="flex flex-col space-y-2">
                    <span className="text-slate-600 font-medium py-2">
                      Welcome, {user?.fullName || user?.email}
                    </span>
                    <button
                      onClick={handleLogout}
                      className="text-slate-600 hover:text-lightbrown-600 font-medium transition-colors py-2 text-left"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={handleLogin}
                      className="text-slate-600 hover:text-lightbrown-600 font-medium transition-colors py-2 text-left"
                    >
                      Login
                    </button>
                    <Button size="sm" className="w-full" onClick={handleGetStarted}>
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header