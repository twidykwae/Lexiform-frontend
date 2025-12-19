import { useState } from "react"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Button from "../components/ui/Button"
import Card from "../components/ui/Card"
import Section from "../components/ui/Section"
import { 
  FileText, 
  Users, 
  Briefcase, 
  Home, 
  ShoppingCart, 
  UserCheck, 
  ArrowRight, 
  Download,
  Send,
  Eye,
  CheckCircle
} from "lucide-react"

const ContractGenerator = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({})

  const contractTemplates = [
    {
      id: "nda",
      title: "Non-Disclosure Agreement (NDA)",
      description: "Protect confidential information between parties",
      icon: UserCheck,
      category: "Business",
      popular: true
    },
    {
      id: "employment",
      title: "Employment Contract",
      description: "Standard employment agreement for hiring staff",
      icon: Users,
      category: "HR",
      popular: true
    },
    {
      id: "service",
      title: "Service Agreement",
      description: "Professional service contracts for freelancers and agencies",
      icon: Briefcase,
      category: "Business",
      popular: false
    },
    {
      id: "rental",
      title: "Rental Agreement",
      description: "Residential and commercial property rental contracts",
      icon: Home,
      category: "Real Estate",
      popular: true
    },
    {
      id: "purchase",
      title: "Purchase Agreement",
      description: "Buy and sell agreements for goods and services",
      icon: ShoppingCart,
      category: "Sales",
      popular: false
    },
    {
      id: "partnership",
      title: "Partnership Agreement",
      description: "Business partnership and joint venture contracts",
      icon: Users,
      category: "Business",
      popular: false
    }
  ]

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template)
    setCurrentStep(2)
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNextStep = () => {
    setCurrentStep(currentStep + 1)
  }

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Choose Your Contract Template</h2>
              <p className="text-xl text-slate-600">Select from our library of Ghana-specific legal templates</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contractTemplates.map((template) => (
                <Card 
                  key={template.id} 
                  className={`p-6 cursor-pointer transition-all hover:shadow-lg hover:scale-105 ${
                    selectedTemplate?.id === template.id ? 'ring-2 ring-lightbrown-600' : ''
                  }`}
                  onClick={() => handleTemplateSelect(template)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-lightbrown-100 rounded-lg flex items-center justify-center">
                      <template.icon className="w-6 h-6 text-lightbrown-600" />
                    </div>
                    {template.popular && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                        Popular
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{template.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{template.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {template.category}
                    </span>
                    <ArrowRight className="w-4 h-4 text-lightbrown-600" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Contract Details</h2>
              <p className="text-xl text-slate-600">Fill in the specific information for your {selectedTemplate?.title}</p>
            </div>

            <div className="max-w-2xl mx-auto">
              <Card className="p-8">
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Your Name/Company
                      </label>
                      <input
                        type="text"
                        name="yourName"
                        value={formData.yourName || ""}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                        placeholder="Enter your name or company"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Other Party Name
                      </label>
                      <input
                        type="text"
                        name="otherPartyName"
                        value={formData.otherPartyName || ""}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                        placeholder="Enter the other party's name"
                        required
                      />
                    </div>
                  </div>

                  {/* Contract Specific Fields */}
                  {selectedTemplate?.id === "employment" && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Position/Job Title
                        </label>
                        <input
                          type="text"
                          name="jobTitle"
                          value={formData.jobTitle || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                          placeholder="e.g., Software Developer"
                          required
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Salary (GHS)
                          </label>
                          <input
                            type="number"
                            name="salary"
                            value={formData.salary || ""}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                            placeholder="e.g., 5000"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Start Date
                          </label>
                          <input
                            type="date"
                            name="startDate"
                            value={formData.startDate || ""}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {selectedTemplate?.id === "rental" && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Property Address
                        </label>
                        <textarea
                          name="propertyAddress"
                          value={formData.propertyAddress || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                          rows={3}
                          placeholder="Enter full property address"
                          required
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Monthly Rent (GHS)
                          </label>
                          <input
                            type="number"
                            name="monthlyRent"
                            value={formData.monthlyRent || ""}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                            placeholder="e.g., 1200"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Lease Duration (months)
                          </label>
                          <input
                            type="number"
                            name="leaseDuration"
                            value={formData.leaseDuration || ""}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                            placeholder="e.g., 12"
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Additional Terms */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Additional Terms (Optional)
                    </label>
                    <textarea
                      name="additionalTerms"
                      value={formData.additionalTerms || ""}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lightbrown-500"
                      rows={4}
                      placeholder="Add any specific terms or conditions..."
                    />
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <Button variant="outline" onClick={handlePrevStep}>
                    Back
                  </Button>
                  <Button onClick={handleNextStep}>
                    Generate Contract
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )

      case 3:
        return (
          <div>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Contract Generated Successfully!</h2>
              <p className="text-xl text-slate-600">Your {selectedTemplate?.title} is ready for review and signing</p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Contract Preview */}
                <div className="lg:col-span-2">
                  <Card className="p-8">
                    <div className="border-b border-slate-200 pb-6 mb-6">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedTemplate?.title}</h3>
                      <p className="text-slate-600">Generated on {new Date().toLocaleDateString()}</p>
                    </div>
                    
                    <div className="space-y-6 text-slate-700">
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Parties Involved:</h4>
                        <p><strong>Party 1:</strong> {formData.yourName || "Your Name"}</p>
                        <p><strong>Party 2:</strong> {formData.otherPartyName || "Other Party Name"}</p>
                      </div>
                      
                      <div className="prose max-w-none">
                        <p>This {selectedTemplate?.title} ("Agreement") is entered into on {new Date().toLocaleDateString()} between {formData.yourName || "[Your Name]"} and {formData.otherPartyName || "[Other Party Name]"}.</p>
                        
                        <h4 className="font-semibold mt-6 mb-2">Terms and Conditions:</h4>
                        <p>This is a preview of your contract. The full contract will include all necessary legal clauses, terms, and conditions specific to Ghanaian law.</p>
                        
                        {formData.additionalTerms && (
                          <>
                            <h4 className="font-semibold mt-6 mb-2">Additional Terms:</h4>
                            <p>{formData.additionalTerms}</p>
                          </>
                        )}
                        
                        <p className="mt-6 text-sm text-slate-500">
                          <em>This is a simplified preview. The generated contract will include all necessary legal provisions, signatures sections, and compliance with Ghanaian law.</em>
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Actions Panel */}
                <div className="space-y-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Next Steps</h3>
                    <div className="space-y-3">
                      <Button className="w-full" size="lg">
                        <Eye className="mr-2 w-4 h-4" />
                        Preview Full Contract
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Download className="mr-2 w-4 h-4" />
                        Download PDF
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Send className="mr-2 w-4 h-4" />
                        Send for Signature
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Contract Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Template:</span>
                        <span className="font-medium">{selectedTemplate?.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Status:</span>
                        <span className="text-green-600 font-medium">Generated</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Parties:</span>
                        <span className="font-medium">2</span>
                      </div>
                    </div>
                  </Card>

                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      setCurrentStep(1)
                      setSelectedTemplate(null)
                      setFormData({})
                    }}
                  >
                    Generate Another Contract
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-lightbrown-50">
      <Header />
      
      <Section className="pt-24 pb-16">
        <div className="container">
          {/* Progress Indicator */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step <= currentStep 
                      ? 'bg-lightbrown-600 text-white' 
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-16 h-0.5 mx-2 ${
                      step < currentStep ? 'bg-lightbrown-600' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-slate-600 mt-2 max-w-xs mx-auto">
              <span>Select Template</span>
              <span>Fill Details</span>
              <span>Generate</span>
            </div>
          </div>

          {renderStepContent()}
        </div>
      </Section>

      <Footer />
    </div>
  )
}

export default ContractGenerator