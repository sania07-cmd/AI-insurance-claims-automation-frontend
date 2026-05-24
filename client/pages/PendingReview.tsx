import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ClaimCard from "@/components/ClaimCard";
import { mockClaims } from "@/lib/mockData";

const clientNavItems = [
  { label: "Dashboard", path: "/client/dashboard" },
  { label: "Pending Reviews", path: "/client/pending" },
];

export default function PendingReview() {
  const [sortBy, setSortBy] = useState<"date" | "fraudScore" | "amount">("date");
  const [filterRisk, setFilterRisk] = useState<"all" | "low" | "medium" | "high">("all");

  const pendingClaims = mockClaims.filter((c) => c.status === "Pending Human Review");

  const filteredClaims = pendingClaims.filter((claim) => {
    if (filterRisk === "all") return true;
    if (filterRisk === "low")
      return claim.riskCategory === "Low Risk";
    if (filterRisk === "medium")
      return claim.riskCategory === "Medium Risk";
    if (filterRisk === "high")
      return claim.riskCategory === "High Risk";
    return true;
  });

  const sortedClaims = [...filteredClaims].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime();
    }
    if (sortBy === "fraudScore") {
      return (b.fraudScore || 0) - (a.fraudScore || 0);
    }
    if (sortBy === "amount") {
      return b.demandedAmount - a.demandedAmount;
    }
    return 0;
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar items={clientNavItems} portalTitle="Adjuster Portal" isClient />

      <main className="flex-1 lg:ml-64 pt-20 lg:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Pending Claims Review
            </h1>
            <p className="text-gray-600 mt-2">
              {sortedClaims.length} claim{sortedClaims.length !== 1 ? "s" : ""} awaiting manual review
            </p>
          </div>

          {/* Filters and Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Category
              </label>
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="all">All Risk Levels</option>
                <option value="low">Low Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="high">High Risk</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="date">Submission Date (Latest)</option>
                <option value="fraudScore">Fraud Score (Highest)</option>
                <option value="amount">Claim Amount (Highest)</option>
              </select>
            </div>
          </div>

          {/* Claims Grid */}
          {sortedClaims.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedClaims.map((claim) => (
                <Link key={claim.id} to={`/client/review/${claim.id}`}>
                  <ClaimCard
                    claim={claim}
                    showFraudScore
                    className="h-full hover:shadow-lg transition-shadow"
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
              <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No pending claims
              </h3>
              <p className="text-gray-600">
                All claims have been reviewed. Check back soon for new submissions.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
