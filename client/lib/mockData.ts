export interface Claim {
  id: string;
  claimNumber: string;
  reportNumber: string;
  policyNumber: string;
  demandedAmount: number;
  approvedAmount?: number;
  status: "Processing" | "Pending Human Review" | "Approved" | "Rejected";
  submissionDate: string;
  fraudScore?: number;
  riskCategory?: string;
  description: string;
  documents: Document[];
  images: Image[];
  aiAnalysis?: string;
  fraudAnalysis?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
}

export interface Image {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
}

export const mockClaims: Claim[] = [
  {
    id: "1",
    claimNumber: "CLM-2024-001",
    reportNumber: "RPT-2024-001",
    policyNumber: "POL-123456",
    demandedAmount: 45000,
    approvedAmount: 42000,
    status: "Approved",
    submissionDate: "2024-01-15",
    fraudScore: 12,
    riskCategory: "Low Risk",
    description:
      "Vehicle collision on Highway 101. Multiple injuries reported. Police report filed (Case #2024-123456).",
    documents: [
      {
        id: "doc1",
        name: "insurance_policy.pdf",
        type: "application/pdf",
        size: 2048000,
        uploadedAt: "2024-01-15",
      },
      {
        id: "doc2",
        name: "police_report.pdf",
        type: "application/pdf",
        size: 1024000,
        uploadedAt: "2024-01-15",
      },
      {
        id: "doc3",
        name: "drivers_license.pdf",
        type: "application/pdf",
        size: 512000,
        uploadedAt: "2024-01-15",
      },
    ],
    images: [
      {
        id: "img1",
        name: "damage_front.jpg",
        url: "https://images.unsplash.com/photo-1462883473259-ca821fc38d5f?w=400&h=300",
        uploadedAt: "2024-01-15",
      },
      {
        id: "img2",
        name: "damage_side.jpg",
        url: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300",
        uploadedAt: "2024-01-15",
      },
    ],
    aiAnalysis:
      "Damage assessment confirms major structural damage to front and side panels. Estimated repair cost aligns with claim amount.",
    fraudAnalysis:
      "Low fraud probability. All supporting documents verified. Police report matches claim description.",
  },
  {
    id: "2",
    claimNumber: "CLM-2024-002",
    reportNumber: "RPT-2024-002",
    policyNumber: "POL-789012",
    demandedAmount: 25000,
    status: "Pending Human Review",
    submissionDate: "2024-02-03",
    fraudScore: 68,
    riskCategory: "Medium Risk",
    description:
      "Water damage to residential property. Burst pipe in basement flooded first floor. Estimated water damage and contents loss.",
    documents: [
      {
        id: "doc4",
        name: "insurance_policy.pdf",
        type: "application/pdf",
        size: 2048000,
        uploadedAt: "2024-02-03",
      },
      {
        id: "doc5",
        name: "repair_estimate.pdf",
        type: "application/pdf",
        size: 756000,
        uploadedAt: "2024-02-03",
      },
    ],
    images: [
      {
        id: "img3",
        name: "water_damage_1.jpg",
        url: "https://images.unsplash.com/photo-1585711033723-87f28e45fb5f?w=400&h=300",
        uploadedAt: "2024-02-03",
      },
    ],
    aiAnalysis:
      "Water damage visible in flooring and walls. Contents appear partially salvageable.",
    fraudAnalysis: "Medium fraud risk detected. Repair estimate pending verification with contractors.",
  },
  {
    id: "3",
    claimNumber: "CLM-2024-003",
    reportNumber: "RPT-2024-003",
    policyNumber: "POL-345678",
    demandedAmount: 35000,
    status: "Processing",
    submissionDate: "2024-02-10",
    fraudScore: 25,
    riskCategory: "Low Risk",
    description:
      "Vehicle theft. Car stolen from residential parking area. Police report filed with case number. Located and recovered 2 days later with minimal damage.",
    documents: [
      {
        id: "doc6",
        name: "insurance_policy.pdf",
        type: "application/pdf",
        size: 2048000,
        uploadedAt: "2024-02-10",
      },
      {
        id: "doc7",
        name: "police_report.pdf",
        type: "application/pdf",
        size: 1280000,
        uploadedAt: "2024-02-10",
      },
    ],
    images: [],
    aiAnalysis:
      "Vehicle recovery report confirms minimal damage. Mechanical systems operational.",
    fraudAnalysis: "Low fraud probability. Police report validates claim details.",
  },
  {
    id: "4",
    claimNumber: "CLM-2024-004",
    reportNumber: "RPT-2024-004",
    policyNumber: "POL-567890",
    demandedAmount: 15000,
    approvedAmount: 12500,
    status: "Approved",
    submissionDate: "2024-01-28",
    fraudScore: 8,
    riskCategory: "Low Risk",
    description:
      "Medical claim for emergency room visit. Patient admitted with acute condition requiring immediate treatment.",
    documents: [
      {
        id: "doc8",
        name: "insurance_policy.pdf",
        type: "application/pdf",
        size: 2048000,
        uploadedAt: "2024-01-28",
      },
      {
        id: "doc9",
        name: "medical_records.pdf",
        type: "application/pdf",
        size: 1536000,
        uploadedAt: "2024-01-28",
      },
    ],
    images: [],
    aiAnalysis: "Medical charges verified with hospital. Treatment necessary and appropriate.",
    fraudAnalysis: "No fraud indicators detected.",
  },
  {
    id: "5",
    claimNumber: "CLM-2024-005",
    reportNumber: "RPT-2024-005",
    policyNumber: "POL-234567",
    demandedAmount: 55000,
    status: "Pending Human Review",
    submissionDate: "2024-02-08",
    fraudScore: 82,
    riskCategory: "High Risk",
    description:
      "Fire damage claim. Kitchen fire caused significant structural damage and total loss of contents.",
    documents: [
      {
        id: "doc10",
        name: "insurance_policy.pdf",
        type: "application/pdf",
        size: 2048000,
        uploadedAt: "2024-02-08",
      },
      {
        id: "doc11",
        name: "fire_department_report.pdf",
        type: "application/pdf",
        size: 1792000,
        uploadedAt: "2024-02-08",
      },
    ],
    images: [
      {
        id: "img4",
        name: "fire_damage_1.jpg",
        url: "https://images.unsplash.com/photo-1513694203232-fe5fc1c3a079?w=400&h=300",
        uploadedAt: "2024-02-08",
      },
      {
        id: "img5",
        name: "fire_damage_2.jpg",
        url: "https://images.unsplash.com/photo-1590859180134-9a3a9a6c3fe1?w=400&h=300",
        uploadedAt: "2024-02-08",
      },
    ],
    aiAnalysis: "Extensive structural damage confirmed. Total rebuild required.",
    fraudAnalysis:
      "High fraud risk. Fire department report pending full investigation. Claim amount significantly exceeds estimated rebuild costs.",
  },
];

export const mockAnalytics = {
  pendingClaims: 8,
  totalClaims: 245,
  approvedClaims: 198,
  totalApprovedValue: 1250000,
  approvalRate: 80.8,
  monthlyVolume: [
    { month: "Jan", claims: 32, approved: 28 },
    { month: "Feb", claims: 35, approved: 26 },
    { month: "Mar", claims: 28, approved: 24 },
    { month: "Apr", claims: 42, approved: 35 },
    { month: "May", claims: 38, approved: 30 },
    { month: "Jun", claims: 45, approved: 38 },
  ],
  settlementTrend: [
    { month: "Jan", amount: 85000 },
    { month: "Feb", amount: 92000 },
    { month: "Mar", amount: 78000 },
    { month: "Apr", amount: 105000 },
    { month: "May", amount: 98000 },
    { month: "Jun", amount: 112000 },
  ],
};
