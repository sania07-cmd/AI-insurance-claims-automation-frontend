import { ChevronRight } from "lucide-react";
import { Claim } from "@/lib/mockData";
import StatusBadge from "./StatusBadge";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ClaimCardProps {
  claim: Claim;
  onViewDetails?: (claim: Claim) => void;
  isClickable?: boolean;
  link?: string;
  showFraudScore?: boolean;
  className?: string;
}

export default function ClaimCard({
  claim,
  onViewDetails,
  isClickable = false,
  link,
  showFraudScore = false,
  className,
}: ClaimCardProps) {
  const content = (
    <div
      className={cn(
        "bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow",
        isClickable && "cursor-pointer hover:border-gray-300",
        className
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
            Claim Number
          </p>
          <h3 className="text-lg font-bold text-gray-900 mt-1">
            {claim.claimNumber}
          </h3>
        </div>
        <StatusBadge status={claim.status} />
      </div>

      <div className="space-y-3 mb-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-wide">
              Report Number
            </p>
            <p className="text-sm font-semibold text-gray-900 mt-1">
              {claim.reportNumber}
            </p>
          </div>
          {claim.approvedAmount && (
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                Approved Amount
              </p>
              <p className="text-sm font-semibold text-green-600 mt-1">
                ${claim.approvedAmount.toLocaleString()}
              </p>
            </div>
          )}
          {!claim.approvedAmount && (
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                Claimed Amount
              </p>
              <p className="text-sm font-semibold text-gray-900 mt-1">
                ${claim.demandedAmount.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600 uppercase tracking-wide">
            Submission Date
          </p>
          <p className="text-sm font-medium text-gray-900 mt-1">
            {new Date(claim.submissionDate).toLocaleDateString()}
          </p>
        </div>

        {showFraudScore && claim.fraudScore !== undefined && (
          <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                Fraud Score
              </p>
              <p className="text-sm font-medium text-gray-900 mt-1">
                {claim.fraudScore}/100
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                Risk Category
              </p>
              <p className="text-sm font-medium text-gray-900 mt-1">
                {claim.riskCategory}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (link) {
    return <Link to={link}>{content}</Link>;
  }

  if (isClickable && onViewDetails) {
    return (
      <div onClick={() => onViewDetails(claim)} className="cursor-pointer">
        {content}
      </div>
    );
  }

  return content;
}
