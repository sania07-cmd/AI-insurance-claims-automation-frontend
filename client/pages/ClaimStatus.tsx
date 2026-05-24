import { useState } from "react";
import { Download, ChevronRight } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ClaimCard from "@/components/ClaimCard";
import { mockClaims, Claim } from "@/lib/mockData";

const navItems = [
  { label: "Submit Claim", path: "/submit-claim" },
  { label: "View Claim Status", path: "/claim-status" },
];

export default function ClaimStatus() {
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClaims = mockClaims.filter(
    (claim) =>
      claim.claimNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.policyNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar items={navItems} portalTitle="Customer Portal" />

      <main className="flex-1 lg:ml-64 pt-20 lg:pt-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Claim Status
            </h1>
            <p className="text-gray-600 mt-2">
              Track your submitted insurance claims.
            </p>
          </div>

          {/* Search */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search by claim number or policy number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Claims Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {filteredClaims.map((claim) => (
              <div key={claim.id} className="group">
                <ClaimCard claim={claim} />
                <div className="mt-3 flex gap-3">
                  <button
                    onClick={() => setSelectedClaim(claim)}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                  >
                    View Details
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg font-medium hover:bg-gray-300 transition-colors text-sm flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Report
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredClaims.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No claims found</p>
            </div>
          )}
        </div>
      </main>

      {/* Details Modal */}
      {selectedClaim && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 lg:p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Claim Details
                </h2>
                <button
                  onClick={() => setSelectedClaim(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Claim Number</p>
                    <p className="font-bold text-gray-900">
                      {selectedClaim.claimNumber}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Report Number</p>
                    <p className="font-bold text-gray-900">
                      {selectedClaim.reportNumber}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Policy Number</p>
                    <p className="font-bold text-gray-900">
                      {selectedClaim.policyNumber}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Demanded Amount</p>
                    <p className="font-bold text-gray-900">
                      ${selectedClaim.demandedAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                {selectedClaim.description && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Description
                    </h3>
                    <p className="text-gray-700">{selectedClaim.description}</p>
                  </div>
                )}

                {selectedClaim.documents.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Documents
                    </h3>
                    <div className="space-y-2">
                      {selectedClaim.documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <span className="text-sm font-medium text-gray-900">
                            {doc.name}
                          </span>
                          <button className="text-blue-600 hover:text-blue-700">
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedClaim.images.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Images
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {selectedClaim.images.map((img) => (
                        <img
                          key={img.id}
                          src={img.url}
                          alt={img.name}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setSelectedClaim(null)}
                className="w-full mt-6 px-4 py-2 bg-gray-200 text-gray-900 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
