import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Section from "../components/ui/Section"
import Button from "../components/ui/Button"
import Card from "../components/ui/Card"
import { FileText, PenTool, Shield, Users, CheckCircle, ArrowRight, Scale, Clock, Globe } from "lucide-react"
import { isAuthenticated } from "../api/auth"

const LandingPage = () => {
  const authenticated = isAuthenticated()

  const features = [
    {
      icon: FileText,
      title: "Smart Contract Generator",
      description:
        "Create professional legal contracts in minutes using our AI-powered templates designed for Ghanaian law.",
    },
    {
      icon: PenTool,
      title: "Digital Signatures",
      description:
        "Sign contracts securely online with legally binding digital signatures that comply with local regulations.",
    },
    {
      icon: Shield,
      title: "Secure Document Management",
      description: "Store and manage all your contracts in one secure dashboard with advanced encryption and backup.",
    },
    {
      icon: Users,
      title: "Multi-party Collaboration",
      description: "Invite multiple parties to review, edit, and sign contracts with real-time collaboration features.",
    },
  ]

  const benefits = [
    "Save 80% time on contract creation",
    "Legally compliant with Ghanaian law",
    "Bank-level security encryption",
    "24/7 customer support in local languages",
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

  const handleScheduleDemo = () => {
    // You can implement demo scheduling logic here
    alert("Demo scheduling feature coming soon!")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-lightbrown-50">
      <Header />

      {/* Hero Section */}
      <Section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-2 bg-lightbrown-100 text-lightbrown-800 px-4 py-2 rounded-full text-sm font-medium">
                <Scale className="w-4 h-4" />
                <span>Trusted by 1000+ Ghanaian Businesses</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Create Legal Contracts
              <span className="text-lightbrown-600 block">In Minutes, Not Hours</span>
            </h1>

            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              LexiForm helps Ghanaian businesses and individuals create, sign, and manage professional legal contracts
              with ease. From NDAs to employment agreements, we've got you covered.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="w-full sm:w-auto" onClick={handleGenerateContract}>
                Generate Your First Contract
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-slate-500">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>No Legal Experience Required</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-lightbrown-500" />
                <span>5-Minute Setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-purple-500" />
                <span>Ghana-Specific Templates</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section className="py-20 bg-white" id="features">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need for Legal Contracts
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools you need to create, manage, and execute legal contracts
              efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-lightbrown-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-lightbrown-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* How It Works Section */}
      <Section className="py-20 bg-slate-50" id="how-it-works">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How LexiForm Works</h2>
            <p className="text-xl text-slate-600">Get your legal contracts ready in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-lightbrown-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Choose Template</h3>
              <p className="text-slate-600">Select from our library of Ghana-specific legal contract templates</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-lightbrown-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Customize Details</h3>
              <p className="text-slate-600">Fill in your specific information using our guided form interface</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-lightbrown-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Sign & Share</h3>
              <p className="text-slate-600">Get digital signatures and share your completed contract instantly</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section className="py-20 bg-lightbrown-600 text-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose LexiForm?</h2>
              <p className="text-xl text-lightbrown-100 mb-8">
                Join thousands of Ghanaian businesses who trust LexiForm for their legal contract needs.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button variant="secondary" size="lg" onClick={handleGetStarted}>
                  Start Free Trial
                </Button>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="text-lightbrown-100 mb-6">Contracts Generated</div>

                <div className="text-4xl font-bold mb-2">99.9%</div>
                <div className="text-lightbrown-100 mb-6">Uptime Guarantee</div>

                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-lightbrown-100">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Pricing Section */}
      <Section className="py-20 bg-white" id="pricing">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-slate-600">Choose the plan that works best for your business</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <Card className="p-8 text-center">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Starter</h3>
              <div className="text-4xl font-bold text-lightbrown-600 mb-2">GHS 50</div>
              <div className="text-slate-600 mb-6">per month</div>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>5 contracts per month</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Basic templates</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Email support</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full" onClick={handleGetStarted}>
                Get Started
              </Button>
            </Card>

            {/* Professional Plan */}
            <Card className="p-8 text-center border-2 border-lightbrown-600 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-lightbrown-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Professional</h3>
              <div className="text-4xl font-bold text-lightbrown-600 mb-2">GHS 150</div>
              <div className="text-slate-600 mb-6">per month</div>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>25 contracts per month</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>All templates</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Priority support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Digital signatures</span>
                </li>
              </ul>
              <Button className="w-full" onClick={handleGetStarted}>
                Get Started
              </Button>
            </Card>

            {/* Enterprise Plan */}
            <Card className="p-8 text-center">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Enterprise</h3>
              <div className="text-4xl font-bold text-lightbrown-600 mb-2">GHS 500</div>
              <div className="text-slate-600 mb-6">per month</div>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Unlimited contracts</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Custom templates</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>24/7 phone support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>API access</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full" onClick={handleGetStarted}>
                Contact Sales
              </Button>
            </Card>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Ready to Create Your First Contract?</h2>
            <p className="text-xl text-slate-600 mb-8">
              Join thousands of satisfied users who have streamlined their legal processes with LexiForm. Start your
              free trial today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="w-full sm:w-auto" onClick={handleGetStarted}>
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent" onClick={handleScheduleDemo}>
                Schedule Demo
              </Button>
            </div>

            <p className="text-sm text-slate-500 mt-4">No credit card required • 14-day free trial • Cancel anytime</p>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  )
}

export default LandingPage