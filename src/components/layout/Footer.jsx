import { Scale, Mail, Phone, MapPin } from "lucide-react"

const Footer = () => {
  const footerLinks = {
    Product: [
      { name: "Features", href: "#" },
      { name: "Pricing", href: "#" },
      { name: "Templates", href: "#" },
      { name: "API", href: "#" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Compliance", href: "#" },
    ],
    Support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Us", href: "#" },
      { name: "Documentation", href: "#" },
      { name: "Status", href: "#" },
    ],
    Company: [
      { name: "About Us", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Press", href: "#" },
    ],
  }

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-lightbrown-600 rounded-lg flex items-center justify-center">
                <Scale className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">LexiForm</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              Empowering Ghanaian businesses with smart legal contract solutions. Create, sign, and manage contracts
              with confidence.
            </p>

            <div className="space-y-2 text-sm text-slate-400">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Accra, Ghana</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+233 XX XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>hello@lexiform.gh</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-slate-400">© 2024 LexiForm. All rights reserved.</div>

            <div className="text-sm text-slate-400">
              <span className="mr-4">🇬🇭 Made in Ghana</span>
              <span>Compliant with Ghanaian Law</span>
            </div>
          </div>

          <div className="mt-4 text-xs text-slate-500 text-center md:text-left">
            <p>
              <strong>Legal Disclaimer:</strong> LexiForm provides contract templates and tools for informational
              purposes. While our templates are designed to comply with Ghanaian law, we recommend consulting with a
              qualified legal professional for complex matters. LexiForm is not a law firm and does not provide legal
              advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
