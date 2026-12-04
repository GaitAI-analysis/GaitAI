// ============================================================================
// PRODUCT PORTFOLIO — STANDALONE APPLICATIONS AND THE SHARED CORE ENGINE
// ----------------------------------------------------------------------------
// The catalogue has three kinds of thing, and they are never added together:
//
//   product modules        the 24 MobilityCare and SecureVision modules in
//                          products.ts — the canonical catalogue unit
//   applications           engineered software or hardware-integrated
//                          applications (this file). An application that
//                          implements a catalogue module names that module in
//                          `implements` and is NOT an extra module
//   core engine            the shared technology the applications are built
//                          on (`coreEngine` below)
//
// SOURCING RULE. Every capability below is one the application's engineering
// record shows as implemented, written in the present tense. A capability that
// exists only as design intent is not listed here; on the Core Engine it is
// marked `architecture` rather than `implemented`. Engineering figures are
// published only with the record's own test conditions beside them.
//
// PUBLIC REPOSITORY. This file is served to everyone and committed to a public
// repository: no source-repository names, hosting addresses, ports, internal
// endpoints or licensing records belong in it. The internal readiness register
// that backs it is kept outside this repository.
// ============================================================================

export type PortfolioFamily =
  | "embedded"
  | "clinical"
  | "forensic"
  | "healthcare";

export const portfolioFamilies: Record<
  PortfolioFamily,
  { label: string; description: string }
> = {
  embedded: {
    label: "Embedded and Sensor Intelligence",
    description:
      "Hardware-integrated movement acquisition, on-device analytics and local storage.",
  },
  clinical: {
    label: "Clinical and Mobility Intelligence",
    description:
      "Video-based gait measurement and longitudinal assessment for professional review.",
  },
  forensic: {
    label: "Security and Forensic Intelligence",
    description:
      "Examiner-led gait comparison and candidate review for authorised investigation.",
  },
  healthcare: {
    label: "Personal and Family Healthcare",
    description:
      "Personal and family health-record management, separate from gait analysis.",
  },
};

export interface EngineeringRecord {
  value: string;
  label: string;
  /** The record's own test conditions — always rendered beside the value. */
  conditions: string;
}

export interface PortfolioApplication {
  id: string;
  name: string;
  short: string;
  family: PortfolioFamily;
  /** Where the application is presented on this site. */
  href: string;
  /** True when the application has its own page under /products/[id]/. */
  ownPage: boolean;
  headline: string;
  /** Search title for applications with their own page (under 60 chars). */
  seoTitle?: string;
  summary: string;
  overview: string;
  /** Catalogue modules this application implements — never counted twice. */
  implements?: { moduleIds: string[]; note: string };
  capabilities: string[];
  technology: string[];
  industries: string[];
  deliverables: string[];
  deployment: string[];
  engineering?: EngineeringRecord[];
  /** Interpretation and scope — the product documentation disclosure. */
  scope: string;
  /** Short card highlights for the portfolio grid (three). */
  highlights: [string, string, string];
}

export const portfolioApplications: PortfolioApplication[] = [
  {
    id: "motionsense",
    name: "GaitAI MotionSense",
    short: "MotionSense",
    family: "embedded",
    href: "/products/motionsense/",
    ownPage: true,
    headline: "Embedded movement sensing, recorded and analysed on the device.",
    seoTitle: "GaitAI MotionSense — Embedded Movement Sensing",
    summary:
      "A hardware-integrated sensor acquisition platform: embedded motion sensing, live analytics, session recording and local storage on one device.",
    overview:
      "GaitAI MotionSense is a hardware-integrated movement intelligence platform. Real-time firmware on an embedded motion-sensing board samples a 3-axis accelerometer at 100 Hz, records sessions to local microSD storage and serves its own analytics dashboard to any browser on the local network, with no cloud service and no installed software in the path.",
    capabilities: [
      "Embedded 3-axis accelerometer and magnetometer acquisition at 100 Hz on real-time firmware",
      "Device-served analytics dashboard with live movement visualisation",
      "Device control centre: start, pause, resume, stop and timed recordings with storage monitoring and safe eject",
      "Session recording to local microSD storage",
      "Participant-based assessments under pseudonymous IDs, with eight assessment types and session notes",
      "Session replay, search, filtering and side-by-side comparison of recorded assessments",
      "Movement analytics: steps, cadence, step and stride time, activity type, posture, sway and tremor spectrum, each value tagged by its provenance",
      "CSV data export and printable assessment reports",
    ],
    technology: [
      "Real-time embedded firmware (FreeRTOS) with an on-board network stack and file system",
      "Trunk-accelerometer signal processing for step, cadence and stride timing",
      "On-device activity classification",
      "Spectral analysis for sway and tremor descriptors",
      "Self-contained web dashboard served from the device, with light and dark themes",
      "Desktop launcher that discovers the device on the local network",
    ],
    industries: [
      "Rehabilitation and physiotherapy research",
      "Sports and movement science",
      "Mobility programmes for older adults",
      "Movement research laboratories",
      "Embedded and edge AI engineering",
    ],
    deliverables: [
      "Recorded sessions on microSD",
      "CSV exports of samples, activity, sessions and recordings",
      "Printable assessment reports",
      "Session-to-session comparisons",
      "Participant assessment history",
    ],
    deployment: [
      "Runs entirely on the device: no cloud service and no installed software required",
      "Wired Ethernet on the local network, with automatic addressing and local host-name discovery",
      "Any modern browser on the same network opens the dashboard",
      "Data stays on the device's microSD card unless it is exported",
      "Designed for local-network operation; the device is not exposed to the internet",
    ],
    engineering: [
      {
        value: "21 / 21",
        label: "Hardware-in-the-loop checks passed",
        conditions:
          "Bench run, 4 December 2026, firmware 0.1.0: board at rest on the local network with a microSD card fitted.",
      },
      {
        value: "58 / 58",
        label: "Dashboard checks passed",
        conditions:
          "Automated browser walk-through of the device-served dashboard, 5 December 2026. Interface checks, not measurement accuracy.",
      },
      {
        value: "89,236",
        label: "Sensor samples recorded, none dropped",
        conditions:
          "15-minute stationary bench recording at 100 Hz, 5 December 2026. Demonstrates recording continuity, not movement analysis.",
      },
    ],
    scope:
      "MotionSense is an engineering and research instrument. It is not a medical device, and its analytics have not been clinically validated. The current hardware build connects over wired Ethernet; wireless, battery operation and external pressure or joint sensors are not part of it.",
    highlights: [
      "100 Hz embedded acquisition",
      "Device-served live dashboard",
      "microSD recording and CSV export",
    ],
  },
  {
    id: "clinical-studio",
    name: "GaitAI Clinical Studio — Pediatric",
    short: "Clinical Studio",
    family: "clinical",
    href: "/products/clinical-studio/",
    ownPage: true,
    headline: "Video-based gait assessment for paediatric movement services.",
    seoTitle: "GaitAI Clinical Studio — Pediatric Gait Analysis",
    summary:
      "A video-based movement assessment application: pose estimation, joint angles, gait timing, longitudinal comparison and structured PDF reports.",
    overview:
      "GaitAI Clinical Studio — Pediatric is a locally run gait-assessment application for professional review. It converts a walking video into a skeletal movement record, measures gait timing and joint angles, compares a baseline with follow-up assessments and produces structured PDF reports. It is the application implementation of the PediatricMotion module and applies the video-to-measurement approach WalkScan describes.",
    implements: {
      moduleIds: ["pediatricmotion", "walkscan"],
      note: "Implements PediatricMotion and applies the WalkScan measurement approach; it is not counted as an additional module.",
    },
    capabilities: [
      "AI human pose estimation with 26 body landmarks, including heel and toe points",
      "Skeletal movement tracking with overlays for professional review",
      "Knee, hip and ankle joint-angle curves measured in the camera plane",
      "Gait-cycle segmentation from detected foot contacts",
      "Cadence, step time, stride time and timing variability",
      "Left and right asymmetry measures, reported once the sides are verified",
      "Step length and walking speed in metres after a two-point calibration",
      "Baseline and follow-up comparison across assessments",
    ],
    technology: [
      "Person detection and instance segmentation",
      "Whole-body human pose estimation (RTMPose family)",
      "Temporal gait-event detection and gait-cycle segmentation",
      "Two-dimensional kinematics with calibrated spatial measurement",
      "Local patient, video and analysis records with an audit log",
      "Structured PDF report generation",
    ],
    industries: [
      "Paediatric physiotherapy",
      "Child development and neuromotor services",
      "Paediatric orthopaedic follow-up",
      "Rehabilitation research",
    ],
    deliverables: [
      "Structured PDF assessment report",
      "Joint-angle and gait-timing charts",
      "Baseline and follow-up comparison",
      "Assessment history per patient record",
      "Clinician-entered scales (GMFCS, GMFM-88 totals, EVGS/OGS, FMS) recorded alongside the measurements",
    ],
    deployment: [
      "Runs locally on a Windows 11 workstation; video is processed and stored on the machine",
      "NVIDIA GPU recommended, with CPU processing supported",
      "Password-protected, single-site operation",
      "Local records store with an audit log",
    ],
    scope:
      "Clinical Studio supports professional assessment. It does not diagnose, score a condition or recommend treatment, and it is not a medical device. Joint angles are two-dimensional, measurements have not been validated in paediatric populations, and no paediatric reference norms are bundled. Clinical scales are entered by the clinician, never derived from video.",
    highlights: [
      "Pose estimation and joint angles",
      "Gait-cycle, cadence and asymmetry",
      "Longitudinal PDF reporting",
    ],
  },
  {
    id: "gaitcompare",
    name: "GaitCompare",
    short: "GaitCompare",
    family: "forensic",
    href: "/products/gaitcompare/",
    ownPage: true,
    headline: "Structured, examiner-led comparison of walking footage.",
    seoTitle: "GaitCompare — Forensic Gait Comparison",
    summary:
      "A comparative forensic gait-analysis application: silhouettes, deep gait embeddings, gait energy images, quality checks and examiner reports.",
    overview:
      "GaitCompare is a forensic gait-comparison application for trained examiners. It takes a reference video and a questioned video through a guided workflow — detection, tracking, segmentation, pose and gait representation — and returns quantitative similarity measures, visual gait evidence and an examiner report backed by a verifiable audit trail.",
    capabilities: [
      "Guided six-step comparison of a reference video against a questioned video",
      "Person detection, segmentation and tracking, with examiner confirmation of each walker",
      "Silhouette-based gait representation and gait energy image (GEI) visualisation",
      "Deep gait embeddings from several silhouette and skeleton model architectures",
      "Multi-model comparison of the same pair for a consistency view",
      "Gait-cycle strips for side-by-side visual review",
      "Quantitative similarity and distance measures, with evidence-adequacy and quality checks that abstain on unsuitable pairs",
      "Examiner PDF reports backed by a hash-chained audit trail",
    ],
    technology: [
      "Instance segmentation and multi-person tracking",
      "Whole-body human pose estimation (RTMPose family)",
      "Silhouette normalisation and gait energy images",
      "Gait representation learning (silhouette and skeleton embeddings)",
      "Evidence-adequacy and capture-quality assessment",
      "Report generation with model and weights provenance",
    ],
    industries: [
      "Forensic science laboratories",
      "Authorised investigation units",
      "Gait-biometrics research",
    ],
    deliverables: [
      "Similarity measures per model",
      "Gait energy images and gait-cycle visual evidence",
      "Quality and evidence-adequacy findings",
      "Examiner PDF report with model provenance",
      "Verifiable audit log",
    ],
    deployment: [
      "Runs locally on a Windows workstation; footage is processed on the machine",
      "GPU acceleration optional",
      "Individual examiner accounts",
      "Tamper-evident, hash-chained audit trail",
    ],
    scope:
      "A similarity score is not an identity probability: different people can score highly. Results support a trained examiner's assessment and are never an identification or exclusion on their own. Use is limited to lawful, authorised casework under the deploying organisation's governance.",
    highlights: [
      "Silhouettes and gait energy images",
      "Deep gait embeddings",
      "Examiner reports with audit trail",
    ],
  },
  {
    id: "forensicsearch-application",
    name: "GaitAI ForensicSearch",
    short: "ForensicSearch",
    family: "forensic",
    href: "/securevision/forensicsearch/#application",
    ownPage: false,
    headline: "Gallery-based gait candidate review for authorised investigations.",
    summary:
      "The investigation workflow of the ForensicSearch module: a probe walk ranked against an enrolled gait gallery, with pairwise follow-up in GaitCompare.",
    overview:
      "The ForensicSearch application brings the GaitCompare gait engine to the investigation stage. A probe walk extracted from video is compared against a gallery of enrolled, pseudonymised gait templates and returned as a ranked list of candidates for examiner review, with pairwise examination in GaitCompare as the follow-up.",
    implements: {
      moduleIds: ["forensicsearch"],
      note: "The application implementation of the ForensicSearch module; it is not counted as an additional module.",
    },
    capabilities: [
      "Probe-walk extraction from video: detection, tracking and skeletal pose",
      "Enrolment of skeleton-based gait templates under pseudonyms",
      "Candidate ranking of a probe against the enrolled gallery by embedding similarity",
      "Gait-cycle visualisation for each candidate",
      "Hand-off of any candidate to pairwise examination in GaitCompare",
      "Structured analytical reporting through the GaitCompare examiner report",
    ],
    technology: [
      "Skeletal gait embeddings",
      "Silhouette and skeletal feature processing",
      "Similarity ranking over an enrolled gallery",
      "Shared GaitCompare engine and audit trail",
    ],
    industries: [
      "Authorised investigation units",
      "Forensic science laboratories",
    ],
    deliverables: [
      "Ranked candidate list for examiner review",
      "Gait-cycle visual evidence",
      "Examiner report through GaitCompare",
    ],
    deployment: [
      "Runs locally alongside GaitCompare on an examiner workstation",
      "Gallery enrolment under pseudonyms",
    ],
    scope:
      "Candidates are investigative leads for trained review, never identifications. The application does not make accept or reject decisions or exclude unknown persons, and it searches an enrolled gallery rather than video archives. Lawful authorisation, governance and human review are required.",
    highlights: [
      "Ranked gait candidates",
      "Pseudonymised gallery",
      "Examiner follow-up in GaitCompare",
    ],
  },
  {
    id: "gaitai-care",
    name: "GaitAI Care",
    short: "GaitAI Care",
    family: "healthcare",
    href: "/gaitai-care/",
    ownPage: false,
    headline: "Personal and family health records, organised in one place.",
    summary:
      "A personal and family healthcare information application: health records, family profiles, encrypted documents and structured history.",
    overview:
      "GaitAI Care is a personal and family healthcare information management application. Families keep health records, medical documents and structured history for each member in one account, on the web and on Android. It is separate from GaitAI's clinical gait analysis.",
    capabilities: [
      "User accounts with verified email, consent at sign-up and password reset",
      "Family profiles with viewer and editor roles",
      "Encrypted medical document storage for PDF and image files",
      "Text extraction from documents, confirmed by the user before it becomes history",
      "Structured records: medicines, vaccinations, visits, lab series, vitals, growth and a daily care journal",
      "Timeline and search across a family's records",
      "Time-limited, PIN-protected sharing with a doctor",
      "PDF and ZIP export, and deletion of a report, a profile or the account",
    ],
    technology: [
      "Web application and Android app",
      "Encrypted document storage",
      "Local text extraction",
      "Role-based family access",
    ],
    industries: ["Families and caregivers", "Personal health management"],
    deliverables: [
      "Organised family health record",
      "Health timeline",
      "Doctor share links",
      "PDF and ZIP exports",
    ],
    deployment: ["Web", "Android"],
    scope:
      "GaitAI Care organises health information. It is not a medical device and does not diagnose, prescribe or recommend treatment.",
    highlights: [
      "Family health records",
      "Encrypted documents",
      "Share with a doctor",
    ],
  },
];

export const portfolioApplicationById = (id: string) =>
  portfolioApplications.find((a) => a.id === id);

/** Applications with their own page under /products/[id]/. */
export const applicationPages = portfolioApplications.filter((a) => a.ownPage);

/** The application, if any, that implements a catalogue module. */
export const applicationForModule = (moduleId: string) =>
  portfolioApplications.find((a) => a.implements?.moduleIds[0] === moduleId);

// ----------------------------------------------------------------------------
// GAITAI CORE ENGINE
// ----------------------------------------------------------------------------

export interface CoreCapability {
  id: string;
  title: string;
  description: string;
  /**
   * implemented   running in at least one application (named in `in`)
   * architecture  part of the platform design, not yet implemented beyond
   *               what `in` names
   */
  status: "implemented" | "architecture";
  /** Application or app names where the capability is implemented. */
  in: string[];
}

export const coreEngine: CoreCapability[] = [
  {
    id: "computer-vision",
    title: "Computer vision",
    description: "Person detection, instance segmentation and multi-person tracking in walking video.",
    status: "implemented",
    in: ["GaitCompare", "Clinical Studio", "SecureVision app"],
  },
  {
    id: "pose",
    title: "Human pose estimation",
    description: "Whole-body skeletal landmarks per frame, on a workstation or on the phone itself.",
    status: "implemented",
    in: ["Clinical Studio", "GaitCompare", "MobilityCare app"],
  },
  {
    id: "representation",
    title: "Gait representation learning",
    description: "Deep silhouette and skeleton embeddings that summarise how a person walks.",
    status: "implemented",
    in: ["GaitCompare", "ForensicSearch"],
  },
  {
    id: "movement",
    title: "Human movement analysis",
    description: "Gait cycles, cadence, step and stride timing, variability and asymmetry.",
    status: "implemented",
    in: ["Clinical Studio", "MotionSense", "MobilityCare app"],
  },
  {
    id: "temporal",
    title: "Temporal feature extraction",
    description: "Gait events and timing descriptors extracted from pose and sensor sequences.",
    status: "implemented",
    in: ["Clinical Studio", "MotionSense"],
  },
  {
    id: "skeletal",
    title: "Skeletal movement analysis",
    description: "Joint-angle curves and skeleton-based gait models.",
    status: "implemented",
    in: ["Clinical Studio", "GaitCompare"],
  },
  {
    id: "silhouette",
    title: "Silhouette processing",
    description: "Segmented, normalised silhouettes and gait energy images.",
    status: "implemented",
    in: ["GaitCompare"],
  },
  {
    id: "embedded",
    title: "Embedded intelligence",
    description: "Real-time acquisition and on-device activity classification on embedded hardware.",
    status: "implemented",
    in: ["MotionSense"],
  },
  {
    id: "edge",
    title: "Edge AI",
    description: "Analysis that runs where the data is captured — on the phone or on the device — with no upload for processing.",
    status: "implemented",
    in: ["MobilityCare app", "SecureVision app", "MotionSense"],
  },
  {
    id: "reporting",
    title: "Analytical reporting",
    description: "Structured PDF and printable reports, CSV exports and audit trails.",
    status: "implemented",
    in: ["Clinical Studio", "GaitCompare", "MotionSense"],
  },
  {
    id: "multimodal",
    title: "Multimodal sensor integration",
    description: "Combining video-derived movement features with wearable and embedded sensor signals in one record.",
    status: "architecture",
    in: ["MotionSense (accelerometer and magnetometer)"],
  },
];

export const applicationCount = portfolioApplications.length;
