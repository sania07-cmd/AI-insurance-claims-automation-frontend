import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Package, CheckCircle, DollarSign } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import AnalyticsCard from "@/components/AnalyticsCard";
import { mockAnalytics, mockClaims } from "@/lib/mockData";

const clientNavItems = [
  { label: "Dashboard", path: "/client/dashboard" },
  { label: "Pending Reviews", path: "/client/pending" },
];

const COLORS = ["#2563EB", "#22C55E", "#F59E0B", "#EF4444"];

export default function ClientDashboard() {
  const approvedClaims = mockClaims.filter((c) => c.status === "Approved");
  const approvedTableData = approvedClaims.slice(0, 10);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar items={clientNavItems} portalTitle="Adjuster Portal" isClient />

      <main className="flex-1 lg:ml-64 pt-20 lg:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Claims Operations Dashboard
            </h1>
            <p className="text-gray-600 mt-2">
              Monitor claims processing and approval metrics.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <AnalyticsCard
              title="Pending Claims"
              value={mockAnalytics.pendingClaims}
              icon={<Package className="h-6 w-6" />}
              trend={{ value: 12, isPositive: false }}
            />
            <AnalyticsCard
              title="Total Claims"
              value={mockAnalytics.totalClaims}
              icon={<TrendingUp className="h-6 w-6" />}
              trend={{ value: 8, isPositive: true }}
            />
            <AnalyticsCard
              title="Approved Claims"
              value={mockAnalytics.approvedClaims}
              icon={<CheckCircle className="h-6 w-6" />}
              trend={{ value: 5, isPositive: true }}
            />
            <AnalyticsCard
              title="Total Approved Value"
              value={`$${(mockAnalytics.totalApprovedValue / 1000000).toFixed(1)}M`}
              icon={<DollarSign className="h-6 w-6" />}
              trend={{ value: 15, isPositive: true }}
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Claims Volume */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Monthly Claim Volume
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockAnalytics.monthlyVolume}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="claims" fill="#2563EB" name="Total Claims" />
                  <Bar dataKey="approved" fill="#22C55E" name="Approved" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Settlement Amount Trend */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Settlement Amount Trend
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockAnalytics.settlementTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) =>
                      `$${(value / 1000).toFixed(0)}K`
                    }
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#2563EB"
                    strokeWidth={2}
                    name="Amount"
                    dot={{ fill: "#2563EB", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Approval Rate Pie Chart */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Approval Rate Overview
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Approved", value: 198 },
                    { name: "Rejected", value: 25 },
                    { name: "Pending", value: 22 },
                  ]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  <Cell fill="#22C55E" />
                  <Cell fill="#EF4444" />
                  <Cell fill="#F59E0B" />
                </Pie>
                <Tooltip formatter={(value) => value} />
              </PieChart>
            </ResponsiveContainer>
            <div className="text-center mt-4 text-sm text-gray-600">
              <p>Approval Rate: <span className="font-bold text-green-600">{mockAnalytics.approvalRate}%</span></p>
            </div>
          </div>

          {/* Approved Claims Table */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">
                Recent Approved Claims
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-gray-900">
                      Claim Number
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-900">
                      Report Number
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-900">
                      Approved Amount
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-900">
                      Approval Date
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-900">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {approvedTableData.map((claim) => (
                    <tr
                      key={claim.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {claim.claimNumber}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {claim.reportNumber}
                      </td>
                      <td className="px-6 py-4 font-semibold text-green-600">
                        ${claim.approvedAmount?.toLocaleString() || "-"}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {new Date(claim.submissionDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          Approved
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
