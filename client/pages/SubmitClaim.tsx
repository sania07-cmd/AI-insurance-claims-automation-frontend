import { useState } from "react";
import { FileText, AlertCircle, CheckCircle } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import FileUploader from "@/components/FileUploader";
import ImageUploader from "@/components/ImageUploader";

const navItems = [
  { label: "Submit Claim", path: "/submit-claim" },
  { label: "View Claim Status", path: "/claim-status" },
];

export default function SubmitClaim() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    description: "",
    incidentDate: "",
    policyNumber: "",
    demandedAmount: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar items={navItems} portalTitle="Customer Portal" />

      <main className="flex-1 lg:ml-64 pt-20 lg:pt-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Submit Insurance Claim
            </h1>
            <p className="text-gray-600 mt-2">
              Provide claim details and supporting documents.
            </p>
          </div>

          {/* Success Modal */}
          {showSuccess && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
                <div className="flex justify-center mb-4">
                  <CheckCircle className="h-16 w-16 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Claim Submitted Successfully
                </h2>
                <p className="text-gray-600 mb-4">
                  Your claim has been submitted for processing. You can track its
                  status in the "View Claim Status" section.
                </p>
                <p className="text-sm text-gray-500">
                  Claim Number: CLM-2024-006
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Claim Information Section */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Claim Information
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Claim Description
                  </label>
                  <p className="text-sm text-gray-600 mb-3">
                    Include incident details and incident date
                  </p>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Describe the incident, damages, and any relevant details..."
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Incident Date
                  </label>
                  <input
                    type="date"
                    value={formData.incidentDate}
                    onChange={(e) =>
                      setFormData({ ...formData, incidentDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Policy Number
                  </label>
                  <input
                    type="text"
                    value={formData.policyNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, policyNumber: e.target.value })
                    }
                    placeholder="e.g., POL-123456"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Demanded Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-600">$</span>
                    <input
                      type="number"
                      value={formData.demandedAmount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          demandedAmount: e.target.value,
                        })
                      }
                      placeholder="0.00"
                      step="0.01"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      required
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Document Upload Section */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Document Uploads
              </h2>

              <div className="space-y-8">
                <FileUploader
                  label="Upload Insurance Policy Document"
                  accept=".pdf"
                  description="Required: Insurance policy in PDF format"
                />

                <div className="border-t border-gray-200 pt-8">
                  <FileUploader
                    label="Upload Additional Supporting Documents"
                    accept=".pdf"
                    multiple
                    maxFiles={5}
                    description="Upload documents such as Driver's License, Registration Certificate (RC), FIR Copy, Repair Estimates, etc."
                  />
                </div>
              </div>
            </section>

            {/* Damage Evidence Section */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Damage Evidence
              </h2>

              <ImageUploader
                label="Upload Damage Images"
                maxFiles={10}
              />
            </section>

            {/* Actions */}
            <div className="flex gap-4 pb-8">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Submit Claim
              </button>
              <button
                type="button"
                className="flex-1 bg-gray-200 text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Clear Form
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 flex gap-4">
            <AlertCircle className="h-6 w-6 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">
                Processing Information
              </h3>
              <p className="text-sm text-blue-700">
                Our AI system will analyze your claim within 24 hours. Complex
                cases may require manual review by our claims adjuster team. You
                will receive updates via email.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
