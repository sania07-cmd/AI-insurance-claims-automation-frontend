import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Download, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { mockClaims } from "@/lib/mockData";

const clientNavItems = [
  { label: "Dashboard", path: "/client/dashboard" },
  { label: "Pending Reviews", path: "/client/pending" },
];

export default function ClaimReview() {
  const { claimId } = useParams();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const claim = mockClaims.find((c) => c.id === claimId);

  const [decision, setDecision] = useState<"approve" | "reject" | null>(null);
  const [approvedValue, setApprovedValue] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");

  if (!claim) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar items={clientNavItems} portalTitle="Adjuster Portal" isClient />
        <main className="flex-1 lg:ml-64 pt-20 lg:pt-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Claim not found</h1>
            <button
              onClick={() => navigate("/client/pending")}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Back to Pending
            </button>
          </div>
        </main>
      </div>
    );
  }

  const handleSubmitDecision = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleConfirmDecision = () => {
    setShowConfirm(false);
    setShowSuccess(true);
    setTimeout(() => {
      navigate("/client/pending");
    }, 3000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar items={clientNavItems} portalTitle="Adjuster Portal" isClient />

      <main className="flex-1 lg:ml-64 pt-20 lg:pt-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Header */}
          <button
            onClick={() => navigate("/client/pending")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Pending Claims
          </button>

          {/* Success Modal */}
          {showSuccess && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Decision Submitted
                </h2>
                <p className="text-gray-600">
                  Your claim decision has been recorded and processed.
                </p>
              </div>
            </div>
          )}

          {/* Confirmation Modal */}
          {showConfirm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl p-8 max-w-md w-full">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Confirm Decision
                </h2>
                <p className="text-gray-700 mb-6">
                  {decision === "approve"
                    ? `Are you sure you want to approve this claim for $${parseInt(approvedValue || "0").toLocaleString()}?`
                    : "Are you sure you want to reject this claim?"}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-900 rounded-lg font-medium hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmDecision}
                    className={`flex-1 px-4 py-2 text-white rounded-lg font-medium ${
                      decision === "approve"
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          )}

          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Review Claim: {claim.claimNumber}
          </h1>

          {/* Claim Information Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-blue-600 uppercase tracking-wide font-medium">
                  Claim Number
                </p>
                <p className="font-bold text-blue-900 mt-1">
                  {claim.claimNumber}
                </p>
              </div>
              <div>
                <p className="text-xs text-blue-600 uppercase tracking-wide font-medium">
                  Report Number
                </p>
                <p className="font-bold text-blue-900 mt-1">
                  {claim.reportNumber}
                </p>
              </div>
              <div>
                <p className="text-xs text-blue-600 uppercase tracking-wide font-medium">
                  Claim Amount
                </p>
                <p className="font-bold text-blue-900 mt-1">
                  ${claim.demandedAmount.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-blue-600 uppercase tracking-wide font-medium">
                  Policy Number
                </p>
                <p className="font-bold text-blue-900 mt-1">
                  {claim.policyNumber}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-blue-600 uppercase tracking-wide font-medium">
                  Fraud Score
                </p>
                <p className="font-bold text-blue-900 mt-1">
                  {claim.fraudScore}/100
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-blue-600 uppercase tracking-wide font-medium">
                  Risk Category
                </p>
                <p className="font-bold text-blue-900 mt-1">
                  {claim.riskCategory}
                </p>
              </div>
            </div>
          </div>

          {/* Claim Details */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 lg:p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Claim Details
            </h2>

            {claim.description && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Description
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {claim.description}
                </p>
              </div>
            )}

            {claim.documents.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Uploaded Documents
                </h3>
                <div className="space-y-2">
                  {claim.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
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

            {claim.images.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Damage Images
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {claim.images.map((img) => (
                    <img
                      key={img.id}
                      src={img.url}
                      alt={img.name}
                      className="w-full h-32 object-cover rounded-lg border border-gray-200"
                    />
                  ))}
                </div>
              </div>
            )}

            {claim.aiAnalysis && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">
                  AI Analysis
                </h3>
                <p className="text-gray-700 text-sm">{claim.aiAnalysis}</p>
              </div>
            )}

            {claim.fraudAnalysis && (
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Fraud Analysis
                </h3>
                <p className="text-amber-800 text-sm">{claim.fraudAnalysis}</p>
              </div>
            )}
          </div>

          {/* Decision Panel */}
          <form onSubmit={handleSubmitDecision} className="bg-white border border-gray-200 rounded-xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Your Decision
            </h2>

            <div className="space-y-4 mb-6">
              <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                style={{
                  borderColor: decision === "approve" ? "#2563EB" : undefined,
                  backgroundColor: decision === "approve" ? "#EFF6FF" : undefined,
                }}
              >
                <input
                  type="radio"
                  name="decision"
                  value="approve"
                  checked={decision === "approve"}
                  onChange={() => setDecision("approve")}
                  className="h-5 w-5 text-blue-600"
                />
                <span className="font-medium text-gray-900">
                  Approve Claim
                </span>
              </label>

              <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                style={{
                  borderColor: decision === "reject" ? "#EF4444" : undefined,
                  backgroundColor: decision === "reject" ? "#FEF2F2" : undefined,
                }}
              >
                <input
                  type="radio"
                  name="decision"
                  value="reject"
                  checked={decision === "reject"}
                  onChange={() => setDecision("reject")}
                  className="h-5 w-5 text-red-600"
                />
                <span className="font-medium text-gray-900">
                  Reject Claim
                </span>
              </label>
            </div>

            {decision === "approve" && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Approved Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-600">$</span>
                  <input
                    type="number"
                    value={approvedValue}
                    onChange={(e) => setApprovedValue(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full pl-8 pr-4 py-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    required={decision === "approve"}
                  />
                </div>
              </div>
            )}

            {decision === "reject" && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Rejection Reason
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Explain why this claim is being rejected..."
                  rows={4}
                  className="w-full px-4 py-3 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none resize-none"
                  required={decision === "reject"}
                />
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={!decision}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  decision === "approve"
                    ? "bg-green-600 hover:bg-green-700"
                    : decision === "reject"
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-gray-400"
                }`}
              >
                Submit Decision
              </button>
              <button
                type="button"
                onClick={() => navigate("/client/pending")}
                className="flex-1 py-3 px-6 rounded-lg font-semibold bg-gray-200 text-gray-900 hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
