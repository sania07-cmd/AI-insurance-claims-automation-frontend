import { Link } from "react-router-dom";
import { Users, Zap, BarChart3, FileCheck, Shield, Clock } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">InsuranceAI</h1>
          <div className="flex gap-4">
            <Link
              to="/submit-claim"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Customer Portal
            </Link>
            <Link
              to="/client/dashboard"
              className="px-6 py-2 bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              Adjuster Portal
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Insurance Claims Made Simple
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              AI-powered claims processing platform that automates analysis, detects
              fraud, and enables faster approval cycles. For customers and adjusters
              alike.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/submit-claim"
                className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
              >
                Submit a Claim
              </Link>
              <Link
                to="/client/dashboard"
                className="px-8 py-4 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-colors text-center"
              >
                Adjuster Login
              </Link>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-8 border border-blue-500/30 backdrop-blur-sm">
            <div className="aspect-square bg-slate-800 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <FileCheck className="h-24 w-24 text-blue-400 mx-auto mb-4 opacity-50" />
                <p className="text-slate-400">Claims Processing Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-800/50 border-t border-slate-700 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 text-center">
            Powerful Features
          </h3>
          <p className="text-center text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
            Everything you need to manage insurance claims efficiently
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "AI-Powered Analysis",
                description:
                  "Automated claim evaluation with machine learning fraud detection",
              },
              {
                icon: Shield,
                title: "Fraud Detection",
                description:
                  "Advanced algorithms identify suspicious patterns and high-risk claims",
              },
              {
                icon: Clock,
                title: "Faster Processing",
                description:
                  "Reduce claim processing time from weeks to days with automation",
              },
              {
                icon: BarChart3,
                title: "Advanced Analytics",
                description:
                  "Real-time dashboards track approval rates, settlement trends, and KPIs",
              },
              {
                icon: FileCheck,
                title: "Document Management",
                description:
                  "Upload, organize, and access all claim documents in one place",
              },
              {
                icon: Users,
                title: "Collaboration",
                description:
                  "Built for both customers and adjusters with dedicated portals",
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="bg-slate-700/50 border border-slate-600 rounded-xl p-6 hover:border-blue-500 transition-colors"
                >
                  <Icon className="h-12 w-12 text-blue-400 mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-slate-300">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 text-center">
          Two Dedicated Portals
        </h3>
        <p className="text-center text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
          Tailored experiences for customers and claims adjuster professionals
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Customer Portal */}
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-8">
            <h4 className="text-2xl font-bold text-white mb-4">
              Customer Portal
            </h4>
            <p className="text-slate-300 mb-6">
              Easy-to-use interface for submitting claims and tracking status
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Submit insurance claims with document uploads",
                "Track claim status in real-time",
                "Upload damage images and evidence",
                "Receive updates and notifications",
                "Download approved claim reports",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-300">
                  <span className="text-blue-400 font-bold">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/submit-claim"
              className="block w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
            >
              Access Customer Portal
            </Link>
          </div>

          {/* Adjuster Portal */}
          <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-8">
            <h4 className="text-2xl font-bold text-white mb-4">
              Adjuster Portal
            </h4>
            <p className="text-slate-300 mb-6">
              Professional dashboard for managing and reviewing claims
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Operations dashboard with KPIs and analytics",
                "Review pending claims with AI analysis",
                "Approve or reject claims with reasoning",
                "Monitor fraud scores and risk assessment",
                "Track approval rates and settlement trends",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-300">
                  <span className="text-purple-400 font-bold">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/client/dashboard"
              className="block w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors text-center"
            >
              Access Adjuster Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-12 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="text-white font-bold mb-4">InsuranceAI</h5>
              <p className="text-slate-400 text-sm">
                Next-generation insurance claims platform
              </p>
            </div>
            {[
              { title: "Product", items: ["Features", "Pricing", "Security"] },
              { title: "Company", items: ["About", "Blog", "Careers"] },
              { title: "Support", items: ["Help Center", "Contact", "Status"] },
            ].map((col, i) => (
              <div key={i}>
                <h5 className="text-white font-bold mb-4">{col.title}</h5>
                <ul className="space-y-2">
                  {col.items.map((item, j) => (
                    <li key={j}>
                      <a href="#" className="text-slate-400 hover:text-white text-sm">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-700 pt-8 text-center text-slate-500 text-sm">
            <p>&copy; 2024 InsuranceAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
