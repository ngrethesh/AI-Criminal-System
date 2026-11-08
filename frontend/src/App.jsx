
import { useMemo, useState } from "react";

import {
  Activity,
  AlertTriangle,
  Brain,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Download,
  Eye,
  FileText,
  Filter,
  FolderSearch,
  Globe2,
  LayoutDashboard,
  Link2,
  MapPin,
  Menu,
  Network,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Target,
  User,
  Users,
  X,
  Zap,
  Bell,
} from "lucide-react";

import "./App.css";


/* =========================================================
   DEMO CASE DATA
   ========================================================= */

const initialCases = [
  {
    id: "CN-2026-0142",
    title: "North Corridor Network",
    status: "Active",
    risk: "Critical",
    entities: 27,
    links: 64,
    updated: "12 min ago",
    location: "Hyderabad",
    lead: "A. Rao",
    description:
      "Investigation into a connected network involving communication, financial and infrastructure relationships.",
  },

  {
    id: "CN-2026-0138",
    title: "Project Meridian",
    status: "Under Review",
    risk: "High",
    entities: 18,
    links: 39,
    updated: "41 min ago",
    location: "Warangal",
    lead: "K. Sharma",
    description:
      "Analysis of a suspected relationship cluster across multiple monitored entities.",
  },

  {
    id: "CN-2026-0129",
    title: "Eastern Transit Group",
    status: "Active",
    risk: "High",
    entities: 34,
    links: 91,
    updated: "2 hrs ago",
    location: "Vijayawada",
    lead: "S. Khan",
    description:
      "Transportation and communication relationship analysis.",
  },

  {
    id: "CN-2026-0117",
    title: "Financial Relay",
    status: "Monitoring",
    risk: "Medium",
    entities: 12,
    links: 22,
    updated: "5 hrs ago",
    location: "Bengaluru",
    lead: "M. Das",
    description:
      "Monitoring of financial relationship patterns.",
  },

  {
    id: "CN-2026-0104",
    title: "Delta Communications",
    status: "Closed",
    risk: "Low",
    entities: 9,
    links: 14,
    updated: "Yesterday",
    location: "Chennai",
    lead: "R. Singh",
    description:
      "Closed communication-network investigation.",
  },
];


/* =========================================================
   ENTITY DATA
   ========================================================= */

const entities = [
  {
    id: "ENT-001",
    name: "Arjun Mehta",
    type: "Person",
    risk: "Critical",
    connections: 18,
    location: "Hyderabad",
    lastSeen: "Today 14:28",
    tags: ["Coordinator", "Financial"],
  },

  {
    id: "ENT-002",
    name: "R.K. Logistics",
    type: "Organization",
    risk: "High",
    connections: 13,
    location: "Warangal",
    lastSeen: "Today 12:16",
    tags: ["Transport", "Shell"],
  },

  {
    id: "ENT-003",
    name: "+91 98765 43120",
    type: "Phone",
    risk: "High",
    connections: 9,
    location: "Unknown",
    lastSeen: "Today 10:52",
    tags: ["Frequent", "Encrypted"],
  },

  {
    id: "ENT-004",
    name: "M. Prakash",
    type: "Person",
    risk: "Medium",
    connections: 7,
    location: "Vijayawada",
    lastSeen: "Yesterday 20:03",
    tags: ["Associate"],
  },

  {
    id: "ENT-005",
    name: "Apex Trading Pvt Ltd",
    type: "Organization",
    risk: "Medium",
    connections: 6,
    location: "Bengaluru",
    lastSeen: "Yesterday 17:42",
    tags: ["Finance"],
  },

  {
    id: "ENT-006",
    name: "10.24.18.91",
    type: "IP Address",
    risk: "Critical",
    connections: 21,
    location: "India",
    lastSeen: "Today 15:02",
    tags: ["Infrastructure", "TOR"],
  },
];


/* =========================================================
   GRAPH DATA
   ========================================================= */

const nodes = [
  {
    id: 1,
    x: 50,
    y: 50,
    label: "Arjun Mehta",
    type: "Person",
    risk: "Critical",
    size: 78,
  },

  {
    id: 2,
    x: 25,
    y: 28,
    label: "R.K. Logistics",
    type: "Organization",
    risk: "High",
    size: 58,
  },

  {
    id: 3,
    x: 76,
    y: 24,
    label: "+91 98765",
    type: "Phone",
    risk: "High",
    size: 48,
  },

  {
    id: 4,
    x: 78,
    y: 67,
    label: "10.24.18.91",
    type: "IP",
    risk: "Critical",
    size: 62,
  },

  {
    id: 5,
    x: 27,
    y: 75,
    label: "M. Prakash",
    type: "Person",
    risk: "Medium",
    size: 48,
  },

  {
    id: 6,
    x: 51,
    y: 18,
    label: "Apex Trading",
    type: "Organization",
    risk: "Medium",
    size: 44,
  },
];

const edges = [
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
  [2, 6],
  [3, 4],
  [4, 6],
  [5, 2],
];


/* =========================================================
   ALERT DATA
   ========================================================= */

const alerts = [
  {
    time: "15:02",
    title: "High-density connection cluster detected",
    detail:
      "CN-2026-0142 • 8 new relationships in 17 minutes",
    severity: "Critical",
  },

  {
    time: "14:28",
    title: "New critical entity linked",
    detail:
      "ENT-001 connected to 3 monitored entities",
    severity: "High",
  },

  {
    time: "13:51",
    title: "Repeated location overlap",
    detail:
      "4 entities observed within the same geofence",
    severity: "Medium",
  },

  {
    time: "12:40",
    title: "Unusual communication burst",
    detail:
      "Phone cluster exceeded baseline by 240%",
    severity: "High",
  },
];


/* =========================================================
   FILE DOWNLOAD FUNCTION
   ========================================================= */

function downloadFile(
  filename,
  content,
  type = "text/plain"
) {
  const blob = new Blob(
    [content],
    {
      type,
    }
  );

  const url =
    URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;

  link.download = filename;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}


/* =========================================================
   DOWNLOAD CASE JSON
   ========================================================= */

function downloadCaseFile(caseData) {
  const data = {
    platform:
      "CRIMENET Intelligence Platform",

    exportVersion: "1.0",

    exportedAt:
      new Date().toISOString(),

    caseInformation: {
      caseId: caseData.id,
      title: caseData.title,
      status: caseData.status,
      riskLevel: caseData.risk,
      location: caseData.location,
      leadAnalyst: caseData.lead,
      lastUpdated: caseData.updated,
    },

    investigation: {
      description:
        caseData.description ||
        "No description provided.",

      entities:
        caseData.entities,

      relationships:
        caseData.links,
    },
  };

  downloadFile(
    `${caseData.id}-case.json`,
    JSON.stringify(
      data,
      null,
      2
    ),
    "application/json"
  );
}


/* =========================================================
   DOWNLOAD CASE REPORT
   ========================================================= */

function downloadCaseReport(caseData) {
  const report = `
CRIMENET INTELLIGENCE PLATFORM
==============================================

INVESTIGATION REPORT

CASE INFORMATION
----------------------------------------------
Case ID       : ${caseData.id}
Case Title    : ${caseData.title}
Status        : ${caseData.status}
Risk Level    : ${caseData.risk}
Location      : ${caseData.location}
Lead Analyst  : ${caseData.lead}
Last Updated  : ${caseData.updated}

INVESTIGATION DESCRIPTION
----------------------------------------------
${
  caseData.description ||
  "No investigation description provided."
}

NETWORK SUMMARY
----------------------------------------------
Entities      : ${caseData.entities}
Relationships : ${caseData.links}

ANALYTICAL NOTICE
----------------------------------------------
This report contains analytical information
for investigation and review.

Analytical signals should be validated against
source records and independent evidence.

Generated By:
CRIMENET Intelligence Platform

Generated At:
${new Date().toLocaleString()}
`;

  downloadFile(
    `${caseData.id}-investigation-report.txt`,
    report,
    "text/plain"
  );
}


/* =========================================================
   EXPORT GRAPH
   ========================================================= */

function exportNetworkGraph() {
  const graphData = {
    platform:
      "CRIMENET Intelligence Platform",

    exportedAt:
      new Date().toISOString(),

    nodes: nodes.map(
      (node) => ({
        id: node.id,
        label: node.label,
        type: node.type,
        risk: node.risk,

        position: {
          x: node.x,
          y: node.y,
        },
      })
    ),

    relationships:
      edges.map(
        ([source, target]) => ({
          source,
          target,
        })
      ),

    summary: {
      visibleNodes:
        nodes.length,

      relationships:
        edges.length,

      clusters: 3,
    },
  };

  downloadFile(
    "CRIMENET-network-analysis.json",
    JSON.stringify(
      graphData,
      null,
      2
    ),
    "application/json"
  );
}


/* =========================================================
   RISK BADGE
   ========================================================= */

function RiskBadge({ value }) {
  return (
    <span
      className={`risk-badge ${String(
        value
      ).toLowerCase()}`}
    >
      {value}
    </span>
  );
}


/* =========================================================
   STATUS BADGE
   ========================================================= */

function StatusBadge({ value }) {
  return (
    <span
      className={`status-badge ${String(
        value
      )
        .toLowerCase()
        .replaceAll(
          " ",
          "-"
        )}`}
    >
      <span />
      {value}
    </span>
  );
}


/* =========================================================
   SECTION TITLE
   ========================================================= */

function SectionTitle({
  icon: Icon,
  title,
  subtitle,
  action,
}) {
  return (
    <div className="section-title">

      <div>

        <div className="section-title-main">

          <Icon size={18} />

          {title}

        </div>

        {subtitle && (
          <div className="section-subtitle">
            {subtitle}
          </div>
        )}

      </div>

      {action}

    </div>
  );
}


/* =========================================================
   MODAL
   ========================================================= */

function Modal({
  title,
  children,
  onClose,
}) {
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >

      <div
        className="modal"
        onClick={(e) =>
          e.stopPropagation()
        }
      >

        <div className="modal-header">

          <div>

            <h2>
              {title}
            </h2>

            <span>
              CRIMENET Intelligence Workspace
            </span>

          </div>

          <button
            className="icon-button"
            onClick={onClose}
          >
            <X size={18} />
          </button>

        </div>

        <div className="modal-body">
          {children}
        </div>

      </div>

    </div>
  );
}


/* =========================================================
   MINI NETWORK
   ========================================================= */

function MiniNetwork({
  onOpenEntity,
}) {
  return (
    <div className="mini-network">

      <div className="network-grid" />

      <svg
        className="network-lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >

        {edges.map(
          ([a, b]) => {

            const A =
              nodes.find(
                (n) =>
                  n.id === a
              );

            const B =
              nodes.find(
                (n) =>
                  n.id === b
              );

            return (
              <line
                key={`${a}-${b}`}
                x1={A.x}
                y1={A.y}
                x2={B.x}
                y2={B.y}
              />
            );
          }
        )}

      </svg>


      {nodes.map((n) => (

        <button
          key={n.id}
          className={`network-node ${n.risk.toLowerCase()}`}
          style={{
            left: `${n.x}%`,
            top: `${n.y}%`,
            width: n.size,
            height: n.size,
          }}
          onClick={() =>
            onOpenEntity(
              entities[
                (n.id - 1) %
                  entities.length
              ]
            )
          }
        >

          {n.type ===
          "Person" ? (
            <User size={17} />
          ) : n.type ===
            "Organization" ? (
            <Building2
              size={17}
            />
          ) : (
            <Globe2 size={17} />
          )}

        </button>

      ))}


      <div className="network-legend">

        <span>
          <i className="dot critical" />
          Critical
        </span>

        <span>
          <i className="dot high" />
          High
        </span>

        <span>
          <i className="dot medium" />
          Medium
        </span>

      </div>

    </div>
  );
}


/* =========================================================
   DASHBOARD
   ========================================================= */

function Dashboard({
  cases,
  onOpenCase,
  onOpenEntity,
  setPage,
}) {
  return (
    <>

      <div className="page-heading">

        <div>

          <div className="eyebrow">
            <span className="live-dot" />
            LIVE INTELLIGENCE
          </div>

          <h1>
            Command Dashboard
          </h1>

          <p>
            Real-time overview of monitored
            networks, entities, relationships
            and analytical signals.
          </p>

        </div>


        <div className="heading-actions">

          <button
            className="btn secondary"
            onClick={() =>
              window.location.reload()
            }
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            className="btn primary"
            onClick={() =>
              setPage("cases")
            }
          >
            <Plus size={16} />
            New Investigation
          </button>

        </div>

      </div>


      <div className="metric-grid">

        {[
          [
            "Active Cases",
            "24",
            "+8.4%",
            FolderSearch,
            "vs last 30 days",
          ],

          [
            "Monitored Entities",
            "1,284",
            "+12.1%",
            Users,
            "across all cases",
          ],

          [
            "Relationships",
            "8,492",
            "+18.7%",
            Link2,
            "graph connections",
          ],

          [
            "Critical Alerts",
            "17",
            "3 new",
            ShieldAlert,
            "requires attention",
          ],
        ].map(
          ([
            label,
            value,
            trend,
            Icon,
            note,
          ]) => (

            <div
              className="metric-card"
              key={label}
            >

              <div className="metric-top">

                <span>
                  {label}
                </span>

                <div className="metric-icon">
                  <Icon size={19} />
                </div>

              </div>

              <div className="metric-value">
                {value}
              </div>

              <div className="metric-bottom">

                <span className="trend">

                  <Activity size={13} />

                  {trend}

                </span>

                <span>
                  {note}
                </span>

              </div>

            </div>
          )
        )}

      </div>


      <div className="dashboard-grid">

        <div className="panel network-panel">

          <SectionTitle
            icon={Network}
            title="Relationship Network"
            subtitle="Topological view • Case CN-2026-0142"
            action={
              <button
                className="text-btn"
                onClick={() =>
                  setPage("network")
                }
              >
                Open full graph
              </button>
            }
          />

          <MiniNetwork
            onOpenEntity={
              onOpenEntity
            }
          />

        </div>


        <div className="panel">

          <SectionTitle
            icon={AlertTriangle}
            title="Priority Alerts"
            subtitle="Latest analytical signals"
          />

          <div className="alert-list">

            {alerts.map(
              (a) => (

                <div
                  className="alert-row"
                  key={
                    a.time +
                    a.title
                  }
                >

                  <div
                    className={`alert-mark ${a.severity.toLowerCase()}`}
                  >
                    <AlertTriangle
                      size={15}
                    />
                  </div>

                  <div className="alert-content">

                    <b>
                      {a.title}
                    </b>

                    <span>
                      {a.detail}
                    </span>

                  </div>

                  <time>
                    {a.time}
                  </time>

                </div>
              )
            )}

          </div>

        </div>

      </div>


      <div className="panel">

        <SectionTitle
          icon={FolderSearch}
          title="Recent Investigations"
          subtitle="Cases updated most recently"
          action={
            <button
              className="text-btn"
              onClick={() =>
                setPage("cases")
              }
            >
              All cases
            </button>
          }
        />


        <div className="table-wrap">

          <table>

            <thead>

              <tr>
                <th>Case</th>
                <th>Risk</th>
                <th>Status</th>
                <th>Entities</th>
                <th>Relationships</th>
                <th>Location</th>
                <th>Updated</th>
                <th />
              </tr>

            </thead>

            <tbody>

              {cases
                .slice(0, 5)
                .map(
                  (c) => (

                    <tr
                      key={c.id}
                      onClick={() =>
                        onOpenCase(c)
                      }
                    >

                      <td>

                        <div className="cell-main">

                          {c.title}

                          <small>
                            {c.id}
                          </small>

                        </div>

                      </td>

                      <td>
                        <RiskBadge
                          value={
                            c.risk
                          }
                        />
                      </td>

                      <td>
                        <StatusBadge
                          value={
                            c.status
                          }
                        />
                      </td>

                      <td>
                        {c.entities}
                      </td>

                      <td>
                        {c.links}
                      </td>

                      <td>
                        {c.location}
                      </td>

                      <td>
                        {c.updated}
                      </td>

                      <td>

                        <button
                          className="row-action"
                          onClick={(e) => {

                            e.stopPropagation();

                            onOpenCase(
                              c
                            );

                          }}
                        >
                          <Eye
                            size={15}
                          />
                        </button>

                      </td>

                    </tr>
                  )
                )}

            </tbody>

          </table>

        </div>

      </div>

    </>
  );
}


/* =========================================================
   CASE PAGE
   ========================================================= */

function CasesPage({
  cases,
  onOpenCase,
  onCreateCase,
}) {
  const [
    query,
    setQuery,
  ] = useState("");

  const [
    risk,
    setRisk,
  ] = useState("All");


  const filtered =
    cases.filter(
      (c) =>
        `${c.id} ${c.title} ${c.location} ${c.lead}`
          .toLowerCase()
          .includes(
            query.toLowerCase()
          ) &&
        (
          risk === "All" ||
          c.risk === risk
        )
    );


  return (
    <>

      <div className="page-heading">

        <div>

          <div className="eyebrow">
            INVESTIGATIONS
          </div>

          <h1>
            Case Management
          </h1>

          <p>
            Track investigations, risk levels,
            evidence activity and network growth.
          </p>

        </div>


        <button
          className="btn primary"
          onClick={onCreateCase}
        >
          <Plus size={16} />
          Create Case
        </button>

      </div>


      <div className="toolbar panel">

        <div className="search-box">

          <Search size={16} />

          <input
            value={query}
            onChange={(e) =>
              setQuery(
                e.target.value
              )
            }
            placeholder="Search cases, IDs, locations..."
          />

        </div>


        <select
          value={risk}
          onChange={(e) =>
            setRisk(
              e.target.value
            )
          }
        >

          <option>
            All
          </option>

          <option>
            Critical
          </option>

          <option>
            High
          </option>

          <option>
            Medium
          </option>

          <option>
            Low
          </option>

        </select>


        <button className="btn secondary">
          <Filter size={16} />
          More Filters
        </button>

      </div>


      <div className="case-grid">

        {filtered.map(
          (c) => (

            <button
              className="case-card"
              key={c.id}
              onClick={() =>
                onOpenCase(c)
              }
            >

              <div className="case-card-top">

                <span className="case-id">
                  {c.id}
                </span>

                <RiskBadge
                  value={
                    c.risk
                  }
                />

              </div>


              <h3>
                {c.title}
              </h3>


              <p>
                <MapPin size={14} />
                {c.location}
              </p>


              <div className="case-progress">

                <span
                  style={{
                    width:
                      `${Math.min(
                        92,
                        30 +
                          c.entities *
                            2
                      )}%`,
                  }}
                />

              </div>


              <div className="case-stats">

                <span>
                  <Users size={14} />
                  {c.entities}
                  {" "}
                  entities
                </span>

                <span>
                  <Link2 size={14} />
                  {c.links}
                  {" "}
                  links
                </span>

              </div>


              <div className="case-footer">

                <StatusBadge
                  value={
                    c.status
                  }
                />

                <span>
                  {c.updated}
                </span>

              </div>

            </button>
          )
        )}

      </div>

    </>
  );
}


/* =========================================================
   NETWORK PAGE
   ========================================================= */

function NetworkPage({
  onOpenEntity,
  activeCase,
}) {
  const [
    selected,
    setSelected,
  ] = useState(null);

  const [
    activeTab,
    setActiveTab,
  ] = useState(
    "Network"
  );

  const [
    analyzing,
    setAnalyzing,
  ] = useState(false);

  const [
    analysisComplete,
    setAnalysisComplete,
  ] = useState(false);

  const [
    analysisMessage,
    setAnalysisMessage,
  ] = useState("");


  function analyzeNetwork() {

    setAnalyzing(true);

    setAnalysisComplete(
      false
    );

    setAnalysisMessage(
      "Scanning graph relationships..."
    );


    setTimeout(() => {

      setAnalysisMessage(
        "Calculating centrality and relationship strength..."
      );

    }, 600);


    setTimeout(() => {

      setAnalysisMessage(
        "Detecting clusters and anomalous connections..."
      );

    }, 1200);


    setTimeout(() => {

      setAnalyzing(false);

      setAnalysisComplete(
        true
      );

      setAnalysisMessage(
        "Network analysis completed successfully."
      );

    }, 2000);
  }


  return (
    <>

      <div className="page-heading">

        <div>

          <div className="eyebrow">
            GRAPH INTELLIGENCE
          </div>

          <h1>
            Network Analysis
          </h1>

          <p>
            Explore entity relationships,
            clusters, central nodes and
            connection paths.
          </p>

        </div>


        <div className="heading-actions">

          <button
            className="btn secondary"
            onClick={
              exportNetworkGraph
            }
          >

            <Download size={16} />

            Export Graph

          </button>


          <button
            className="btn primary"
            onClick={
              analyzeNetwork
            }
            disabled={analyzing}
          >

            {analyzing ? (
              <>
                <RefreshCw
                  className="spin"
                  size={16}
                />

                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={16} />

                Analyze Network
              </>
            )}

          </button>

        </div>

      </div>


      {activeCase && (

        <div className="active-case-banner">

          <div className="active-case-icon">
            <FolderSearch size={19} />
          </div>


          <div className="active-case-info">

            <span>
              ACTIVE INVESTIGATION
            </span>

            <b>
              {activeCase.title}
            </b>

            <small>
              {activeCase.id}
              {" • "}
              {activeCase.location}
            </small>

          </div>


          <RiskBadge
            value={
              activeCase.risk
            }
          />

        </div>

      )}


      {analyzing && (

        <div className="analysis-running">

          <RefreshCw
            className="spin"
            size={17}
          />

          <div>

            <b>
              Network analysis in progress
            </b>

            <span>
              {analysisMessage}
            </span>

          </div>

        </div>

      )}


      {analysisComplete &&
        !analyzing && (

          <div className="analysis-complete">

            <CheckCircle2 size={18} />

            <div>

              <b>
                Network analysis completed
              </b>

              <span>
                6 nodes, 8 relationships
                and 3 structural clusters
                analyzed.
              </span>

            </div>

          </div>
        )}


      <div className="network-workspace panel">

        <div className="graph-toolbar">

          <div className="graph-tabs">

            {[
              "Network",
              "Timeline",
              "Geospatial",
            ].map(
              (tab) => (

                <button
                  key={tab}
                  className={
                    activeTab ===
                    tab
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveTab(
                      tab
                    )
                  }
                >
                  {tab}
                </button>

              )
            )}

          </div>


          <div className="graph-tools">

            <button>
              <Search size={15} />
            </button>

            <button>
              <Filter size={15} />
            </button>

            <button>
              <SlidersHorizontal
                size={15}
              />
            </button>

            <button
              onClick={() =>
                setSelected(
                  null
                )
              }
            >
              <RefreshCw
                size={15}
              />
            </button>

          </div>

        </div>


        <div className="large-network">

          <div className="network-grid" />


          <svg
            className="network-lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >

            {edges.map(
              ([a, b]) => {

                const A =
                  nodes.find(
                    (n) =>
                      n.id === a
                  );

                const B =
                  nodes.find(
                    (n) =>
                      n.id === b
                  );

                return (
                  <line
                    key={`${a}-${b}`}
                    x1={A.x}
                    y1={A.y}
                    x2={B.x}
                    y2={B.y}
                  />
                );

              }
            )}

          </svg>


          {nodes.map(
            (n) => (

              <button
                key={n.id}
                className={`network-node ${n.risk.toLowerCase()} ${
                  selected?.id ===
                  n.id
                    ? "selected"
                    : ""
                }`}
                style={{
                  left: `${n.x}%`,
                  top: `${n.y}%`,
                  width:
                    n.size + 12,
                  height:
                    n.size + 12,
                }}
                onClick={() => {

                  setSelected(
                    n
                  );

                  onOpenEntity(
                    entities[
                      (n.id - 1) %
                        entities.length
                    ]
                  );

                }}
              >

                {n.type ===
                "Person" ? (
                  <User size={18} />
                ) : n.type ===
                  "Organization" ? (
                  <Building2
                    size={18}
                  />
                ) : (
                  <Globe2
                    size={18}
                  />
                )}

              </button>

            )
          )}


          <div className="graph-info">

            <b>
              {nodes.length}
            </b>

            <span>
              visible nodes
            </span>

            <b>
              {edges.length}
            </b>

            <span>
              relationships
            </span>

            <b>
              3
            </b>

            <span>
              clusters
            </span>

          </div>

        </div>

      </div>


      {analysisComplete && (

        <div className="network-analysis-results">

          <div className="panel">

            <SectionTitle
              icon={Target}
              title="Analysis Results"
              subtitle="Signals identified in the selected network"
            />


            <div className="network-result-grid">

              <div className="network-result-card">

                <div className="result-number">
                  0.91
                </div>

                <span>
                  Network centrality
                </span>

                <RiskBadge
                  value="Critical"
                />

              </div>


              <div className="network-result-card">

                <div className="result-number">
                  8
                </div>

                <span>
                  Relationships detected
                </span>

                <small>
                  Across 6 entities
                </small>

              </div>


              <div className="network-result-card">

                <div className="result-number">
                  3
                </div>

                <span>
                  Structural clusters
                </span>

                <small>
                  Graph segmentation
                </small>

              </div>


              <div className="network-result-card">

                <div className="result-number">
                  0.86
                </div>

                <span>
                  Anomaly signal
                </span>

                <RiskBadge
                  value="High"
                />

              </div>

            </div>

          </div>

        </div>
      )}


      <div className="two-col">

        <div className="panel">

          <SectionTitle
            icon={Target}
            title="Centrality Signals"
            subtitle="Nodes with high structural importance"
          />


          {[
            [
              "Arjun Mehta",
              "Betweenness",
              "0.91",
              "Critical",
            ],

            [
              "10.24.18.91",
              "Degree",
              "0.87",
              "Critical",
            ],

            [
              "R.K. Logistics",
              "Eigenvector",
              "0.79",
              "High",
            ],

            [
              "+91 98765 43120",
              "Degree",
              "0.71",
              "High",
            ],
          ].map(
            (x) => (

              <div
                className="signal-row"
                key={x[0]}
              >

                <div className="avatar">
                  {x[0][0]}
                </div>

                <div>

                  <b>
                    {x[0]}
                  </b>

                  <span>
                    {x[1]}
                    {" "}
                    centrality
                  </span>

                </div>

                <strong>
                  {x[2]}
                </strong>

                <RiskBadge
                  value={x[3]}
                />

              </div>

            )
          )}

        </div>


        <div className="panel">

          <SectionTitle
            icon={Link2}
            title="Relationship Types"
            subtitle="Distribution in selected case"
          />


          {[
            "Communication",
            "Financial",
            "Location",
            "Device",
            "Organization",
          ].map(
            (x, i) => (

              <div
                className="bar-row"
                key={x}
              >

                <span>
                  {x}
                </span>

                <div>

                  <i
                    style={{
                      width:
                        `${86 -
                          i *
                            13}%`,
                    }}
                  />

                </div>

                <b>
                  {
                    [
                      86,
                      73,
                      59,
                      44,
                      31,
                    ][i]
                  }
                  %
                </b>

              </div>

            )
          )}

        </div>

      </div>

    </>
  );
}


/* =========================================================
   ENTITIES PAGE
   ========================================================= */

function EntitiesPage({
  onOpenEntity,
}) {
  const [
    query,
    setQuery,
  ] = useState("");

  const [
    type,
    setType,
  ] = useState("All");


  const filtered =
    entities.filter(
      (e) =>
        `${e.name} ${e.id} ${e.location} ${e.type}`
          .toLowerCase()
          .includes(
            query.toLowerCase()
          ) &&
        (
          type === "All" ||
          e.type === type
        )
    );


  return (
    <>

      <div className="page-heading">

        <div>

          <div className="eyebrow">
            ENTITY INTELLIGENCE
          </div>

          <h1>
            Entities
          </h1>

          <p>
            People, organizations, phones,
            infrastructure and other
            monitored objects.
          </p>

        </div>


        <button className="btn secondary">
          <Download size={16} />
          Export
        </button>

      </div>


      <div className="toolbar panel">

        <div className="search-box">

          <Search size={16} />

          <input
            value={query}
            onChange={(e) =>
              setQuery(
                e.target.value
              )
            }
            placeholder="Search entities..."
          />

        </div>


        <select
          value={type}
          onChange={(e) =>
            setType(
              e.target.value
            )
          }
        >

          <option>
            All
          </option>

          <option>
            Person
          </option>

          <option>
            Organization
          </option>

          <option>
            Phone
          </option>

          <option>
            IP Address
          </option>

        </select>


        <button className="btn secondary">
          <Filter size={16} />
          Filters
        </button>

      </div>


      <div className="entity-grid">

        {filtered.map(
          (e) => (

            <button
              className="entity-card"
              key={e.id}
              onClick={() =>
                onOpenEntity(e)
              }
            >

              <div className="entity-top">

                <div className="entity-avatar">

                  {e.type ===
                  "Person" ? (
                    <User
                      size={22}
                    />
                  ) : e.type ===
                    "Organization" ? (
                    <Building2
                      size={22}
                    />
                  ) : e.type ===
                    "Phone" ? (
                    <Phone
                      size={22}
                    />
                  ) : (
                    <Globe2
                      size={22}
                    />
                  )}

                </div>

                <RiskBadge
                  value={
                    e.risk
                  }
                />

              </div>


              <h3>
                {e.name}
              </h3>


              <span className="entity-type">
                {e.type}
                {" • "}
                {e.id}
              </span>


              <div className="entity-details">

                <span>
                  <Link2 size={14} />
                  {e.connections}
                  {" "}
                  connections
                </span>

                <span>
                  <MapPin size={14} />
                  {e.location}
                </span>

                <span>
                  <Clock3 size={14} />
                  {e.lastSeen}
                </span>

              </div>


              <div className="tag-list">

                {e.tags.map(
                  (t) => (
                    <span
                      key={t}
                    >
                      {t}
                    </span>
                  )
                )}

              </div>

            </button>
          )
        )}

      </div>

    </>
  );
}


/* =========================================================
   AI ANALYSIS
   ========================================================= */

function AnalysisPage() {
  const [
    running,
    setRunning,
  ] = useState(false);

  const [
    done,
    setDone,
  ] = useState(false);


  function runAnalysis() {

    setRunning(true);

    setDone(false);


    setTimeout(() => {

      setRunning(false);

      setDone(true);

    }, 1800);
  }


  return (
    <>

      <div className="page-heading">

        <div>

          <div className="eyebrow">
            AI ANALYTICS
          </div>

          <h1>
            AI Analysis
          </h1>

          <p>
            Analytical signals generated from
            graph structure, temporal patterns
            and entity behavior.
          </p>

        </div>


        <button
          className="btn primary"
          onClick={
            runAnalysis
          }
          disabled={running}
        >

          {running ? (
            <>
              <RefreshCw
                className="spin"
                size={16}
              />

              Analyzing...
            </>
          ) : (
            <>
              <Brain size={16} />
              Run Analysis
            </>
          )}

        </button>

      </div>


      <div className="ai-hero panel">

        <div className="ai-orb">
          <Brain size={30} />
        </div>

        <div>

          <h2>
            Network Intelligence Engine
          </h2>

          <p>
            Combines graph centrality,
            anomaly detection, temporal
            correlation and relationship
            strength to surface patterns
            for analyst review.
          </p>


          <div className="ai-chips">

            <span>
              <CheckCircle2
                size={13}
              />
              Graph scan ready
            </span>

            <span>
              <CheckCircle2
                size={13}
              />
              Temporal model ready
            </span>

            <span>
              <CheckCircle2
                size={13}
              />
              Risk model ready
            </span>

          </div>

        </div>

      </div>


      {done && (

        <div className="success-banner">

          <CheckCircle2
            size={18}
          />

          <div>

            <b>
              Analysis completed
            </b>

            <span>
              New signals were generated
              for case CN-2026-0142.
            </span>

          </div>

        </div>
      )}


      <div className="analysis-grid">

        {[
          [
            "Connection Anomaly",
            "0.92",
            "Critical",
            "A dense burst of new relationships appeared within a short time window.",
            "8 relationships / 17 min",
          ],

          [
            "Centrality Shift",
            "0.86",
            "High",
            "One infrastructure entity became significantly more connected than baseline.",
            "+41% degree",
          ],

          [
            "Location Correlation",
            "0.78",
            "High",
            "Multiple monitored entities share overlapping movement patterns.",
            "4 entities / 3 zones",
          ],

          [
            "Communication Pattern",
            "0.71",
            "Medium",
            "Communication frequency differs from the historical baseline.",
            "+240% volume",
          ],
        ].map(
          (x) => (

            <div
              className="analysis-card"
              key={x[0]}
            >

              <div className="analysis-head">

                <div className="analysis-icon">
                  <Zap size={18} />
                </div>

                <RiskBadge
                  value={x[2]}
                />

              </div>


              <h3>
                {x[0]}
              </h3>


              <div className="confidence">

                <div>

                  <span>
                    Confidence
                  </span>

                  <b>
                    {x[1]}
                  </b>

                </div>

                <div className="confidence-bar">

                  <i
                    style={{
                      width:
                        `${Number(
                          x[1]
                        ) * 100}%`,
                    }}
                  />

                </div>

              </div>


              <p>
                {x[3]}
              </p>

              <small>
                {x[4]}
              </small>

            </div>
          )
        )}

      </div>


      <div className="panel">

        <SectionTitle
          icon={Brain}
          title="Analyst Notes"
          subtitle="AI-generated observations require human verification."
        />

        <div className="notes">

          <div>

            <b>
              Signal interpretation
            </b>

            <p>
              These outputs identify
              patterns and relationships
              for investigation.
            </p>

          </div>


          <div>

            <b>
              Recommended review
            </b>

            <p>
              Validate high-confidence
              signals against source records,
              timestamps and independent
              evidence.
            </p>

          </div>

        </div>

      </div>

    </>
  );
}


/* =========================================================
   REPORTS
   ========================================================= */

function ReportsPage() {
  const reports = [
    [
      "Network Risk Assessment",
      "CN-2026-0142",
      "PDF",
      "Today 15:10",
      "Ready",
    ],

    [
      "Entity Relationship Summary",
      "CN-2026-0142",
      "PDF",
      "Today 14:42",
      "Ready",
    ],

    [
      "Timeline & Activity Report",
      "CN-2026-0138",
      "CSV",
      "Yesterday 19:22",
      "Ready",
    ],

    [
      "AI Signal Audit",
      "CN-2026-0129",
      "PDF",
      "Yesterday 16:04",
      "Ready",
    ],
  ];


  return (
    <>

      <div className="page-heading">

        <div>

          <div className="eyebrow">
            EVIDENCE & REPORTING
          </div>

          <h1>
            Reports
          </h1>

          <p>
            Generate, review and export
            structured investigation reports.
          </p>

        </div>


        <button className="btn primary">
          <FileText size={16} />
          Generate Report
        </button>

      </div>


      <div className="report-summary">

        <div>

          <FileText />

          <b>
            42
          </b>

          <span>
            Reports generated
          </span>

        </div>


        <div>

          <Download />

          <b>
            38
          </b>

          <span>
            Exports this month
          </span>

        </div>


        <div>

          <CheckCircle2 />

          <b>
            100%
          </b>

          <span>
            Report integrity checks
          </span>

        </div>

      </div>


      <div className="panel">

        <SectionTitle
          icon={FileText}
          title="Recent Reports"
          subtitle="Generated investigation artifacts"
        />


        <div className="table-wrap">

          <table>

            <thead>

              <tr>
                <th>
                  Report
                </th>

                <th>
                  Case
                </th>

                <th>
                  Format
                </th>

                <th>
                  Created
                </th>

                <th>
                  Status
                </th>

                <th />
              </tr>

            </thead>


            <tbody>

              {reports.map(
                (r) => (

                  <tr key={r[0]}>

                    <td>

                      <div className="cell-main">

                        {r[0]}

                        <small>
                          Automated intelligence report
                        </small>

                      </div>

                    </td>

                    <td>
                      {r[1]}
                    </td>

                    <td>

                      <span className="format-pill">
                        {r[2]}
                      </span>

                    </td>

                    <td>
                      {r[3]}
                    </td>

                    <td>

                      <StatusBadge
                        value={r[4]}
                      />

                    </td>

                    <td>

                      <button className="row-action">

                        <Download
                          size={15}
                        />

                      </button>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </>
  );
}


/* =========================================================
   SETTINGS
   ========================================================= */

function SettingsPage() {
  const [
    settings,
    setSettings,
  ] = useState({
    alerts: true,
    realtime: true,
    ai: true,
    audit: true,
  });


  function toggle(key) {

    setSettings(
      (s) => ({
        ...s,
        [key]:
          !s[key],
      })
    );
  }


  const items = [
    [
      "alerts",
      "Critical alerts",
      "Receive immediate notifications for high-priority signals.",
    ],

    [
      "realtime",
      "Real-time graph updates",
      "Refresh relationship data automatically while an investigation is open.",
    ],

    [
      "ai",
      "AI analytical signals",
      "Display model-generated pattern and anomaly signals.",
    ],

    [
      "audit",
      "Audit logging",
      "Record analyst actions and report exports for review.",
    ],
  ];


  return (
    <>

      <div className="page-heading">

        <div>

          <div className="eyebrow">
            SYSTEM CONFIGURATION
          </div>

          <h1>
            Settings
          </h1>

          <p>
            Configure workspace behavior,
            notifications and analytical
            features.
          </p>

        </div>


        <button className="btn primary">
          <CheckCircle2 size={16} />
          Save Changes
        </button>

      </div>


      <div className="settings-grid">

        <div className="panel">

          <SectionTitle
            icon={Bell}
            title="Notifications"
            subtitle="Control what appears in your workspace"
          />


          {items.map(
            ([
              key,
              title,
              desc,
            ]) => (

              <div
                className="setting-row"
                key={key}
              >

                <div>

                  <b>
                    {title}
                  </b>

                  <span>
                    {desc}
                  </span>

                </div>


                <button
                  className={`toggle ${
                    settings[key]
                      ? "on"
                      : ""
                  }`}
                  onClick={() =>
                    toggle(key)
                  }
                >

                  <i />

                </button>

              </div>

            )
          )}

        </div>


        <div className="panel">

          <SectionTitle
            icon={Shield}
            title="Security & Access"
            subtitle="Workspace security controls"
          />


          {[
            [
              "Session security",
              "30 minute inactivity timeout",
            ],

            [
              "Data encryption",
              "AES-256 at rest",
            ],

            [
              "API protection",
              "Token authentication enabled",
            ],

            [
              "Audit retention",
              "180 days",
            ],
          ].map(
            (x) => (

              <div
                className="info-row"
                key={x[0]}
              >

                <span>
                  {x[0]}
                </span>

                <b>
                  {x[1]}
                </b>

              </div>

            )
          )}

        </div>

      </div>

    </>
  );
}


/* =========================================================
   MAIN APP
   ========================================================= */

export default function App() {

  const [
    page,
    setPage,
  ] = useState(
    "dashboard"
  );


  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);


  const [
    cases,
    setCases,
  ] = useState(
    initialCases
  );


  const [
    caseModal,
    setCaseModal,
  ] = useState(null);


  const [
    entityModal,
    setEntityModal,
  ] = useState(null);


  const [
    createCaseOpen,
    setCreateCaseOpen,
  ] = useState(false);


  const [
    globalSearch,
    setGlobalSearch,
  ] = useState("");


  const [
    newCase,
    setNewCase,
  ] = useState({
    title: "",
    location: "",
    risk: "Medium",
    description: "",
  });


  /* =======================================================
     NAVIGATION
     ======================================================= */

  const nav = [
    [
      "dashboard",
      "Dashboard",
      LayoutDashboard,
    ],

    [
      "cases",
      "Cases",
      FolderSearch,
    ],

    [
      "network",
      "Network Analysis",
      Network,
    ],

    [
      "entities",
      "Entities",
      Users,
    ],

    [
      "analysis",
      "AI Analysis",
      Brain,
    ],

    [
      "reports",
      "Reports",
      FileText,
    ],
  ];


  /* =======================================================
     SEARCH
     ======================================================= */

  const searchResults =
    useMemo(() => {

      if (
        !globalSearch.trim()
      ) {
        return [];
      }


      const q =
        globalSearch.toLowerCase();


      return [

        ...cases
          .filter(
            (c) =>
              `${c.title} ${c.id}`
                .toLowerCase()
                .includes(q)
          )
          .map(
            (c) => ({
              type: "Case",
              label: c.title,
              sub: c.id,
              item: c,
            })
          ),


        ...entities
          .filter(
            (e) =>
              `${e.name} ${e.id}`
                .toLowerCase()
                .includes(q)
          )
          .map(
            (e) => ({
              type: "Entity",
              label: e.name,
              sub: e.id,
              item: e,
            })
          ),

      ].slice(0, 6);

    }, [
      globalSearch,
      cases,
    ]);


  function openResult(result) {

    setGlobalSearch("");

    if (
      result.type ===
      "Case"
    ) {

      setCaseModal(
        result.item
      );

    } else {

      setEntityModal(
        result.item
      );

    }
  }


  /* =======================================================
     CREATE CASE
     ======================================================= */

  function createCase() {

    if (
      !newCase.title.trim()
    ) {

      alert(
        "Please enter a case title."
      );

      return;
    }


    const generatedId =
      `CN-2026-${String(
        cases.length + 150
      ).padStart(
        4,
        "0"
      )}`;


    const createdCase = {

      id: generatedId,

      title:
        newCase.title.trim(),

      status:
        "Active",

      risk:
        newCase.risk,

      entities: 0,

      links: 0,

      updated:
        "Just now",

      location:
        newCase.location ||
        "Unknown",

      lead:
        "Research Analyst",

      description:
        newCase.description,
    };


    setCases(
      (previous) => [
        createdCase,
        ...previous,
      ]
    );


    setNewCase({
      title: "",
      location: "",
      risk: "Medium",
      description: "",
    });


    setCreateCaseOpen(
      false
    );


    setCaseModal(
      createdCase
    );
  }


  return (
    <div className="app-shell">


      {/* =================================================
          SIDEBAR
          ================================================= */}

      <aside
        className={`sidebar ${
          sidebarOpen
            ? "open"
            : ""
        }`}
      >

        <div className="brand">

          <div className="brand-mark">

            <Shield
              size={21}
            />

          </div>


          <div>

            <b>
              CRIMENET
            </b>

            <span>
              INTELLIGENCE PLATFORM
            </span>

          </div>


          <button
            className="mobile-close"
            onClick={() =>
              setSidebarOpen(
                false
              )
            }
          >
            <X size={18} />
          </button>

        </div>


        <div className="workspace-switch">

          <span className="workspace-dot" />

          <div>

            <b>
              National Operations
            </b>

            <small>
              Analyst Workspace
            </small>

          </div>

          <ChevronDown
            size={15}
          />

        </div>


        <nav>

          <div className="nav-label">
            WORKSPACE
          </div>


          {nav.map(
            ([
              id,
              label,
              Icon,
            ]) => (

              <button
                key={id}
                className={
                  page === id
                    ? "active"
                    : ""
                }
                onClick={() => {

                  setPage(id);

                  setSidebarOpen(
                    false
                  );

                }}
              >

                <Icon size={18} />

                <span>
                  {label}
                </span>


                {id ===
                  "analysis" && (
                  <em>
                    4
                  </em>
                )}

              </button>

            )
          )}


          <div className="nav-label">
            SYSTEM
          </div>


          <button
            className={
              page ===
              "settings"
                ? "active"
                : ""
            }
            onClick={() => {

              setPage(
                "settings"
              );

              setSidebarOpen(
                false
              );

            }}
          >

            <Settings
              size={18}
            />

            <span>
              Settings
            </span>

          </button>

        </nav>


        <div className="sidebar-footer">

          <div className="system-status">

            <span className="live-dot" />

            <div>

              <b>
                All systems operational
              </b>

              <small>
                API • AI • Graph • Database
              </small>

            </div>

          </div>


          <div className="user-mini">

            <div className="avatar">
              RA
            </div>

            <div>

              <b>
                Research Analyst
              </b>

              <small>
                Level 3 access
              </small>

            </div>

            <ChevronDown
              size={14}
            />

          </div>

        </div>

      </aside>


      {/* =================================================
          MAIN
          ================================================= */}

      <main className="main">


        {/* HEADER */}

        <header className="topbar">

          <button
            className="mobile-menu"
            onClick={() =>
              setSidebarOpen(
                true
              )
            }
          >
            <Menu size={21} />
          </button>


          <div className="global-search">

            <Search size={17} />


            <input
              value={
                globalSearch
              }
              onChange={(e) =>
                setGlobalSearch(
                  e.target.value
                )
              }
              placeholder="Search cases, entities, IDs..."
            />


            <kbd>
              ⌘ K
            </kbd>


            {searchResults.length >
              0 && (

              <div className="search-results">

                {searchResults.map(
                  (
                    result,
                    index
                  ) => (

                    <button
                      key={index}
                      onClick={() =>
                        openResult(
                          result
                        )
                      }
                    >

                      <div className="result-icon">

                        {result.type ===
                        "Case" ? (
                          <FolderSearch
                            size={15}
                          />
                        ) : (
                          <User
                            size={15}
                          />
                        )}

                      </div>


                      <div>

                        <b>
                          {
                            result.label
                          }
                        </b>

                        <span>
                          {
                            result.type
                          }
                          {" • "}
                          {
                            result.sub
                          }
                        </span>

                      </div>

                    </button>

                  )
                )}

              </div>

            )}

          </div>


          <div className="top-actions">

            <button className="top-icon">

              <Bell
                size={18}
              />

              <i />

            </button>


            <div className="top-profile">

              <div className="avatar">
                RA
              </div>


              <div>

                <b>
                  Research Analyst
                </b>

                <span>
                  Operations
                </span>

              </div>


              <ChevronDown
                size={15}
              />

            </div>

          </div>

        </header>


        {/* =================================================
            CONTENT
            ================================================= */}

        <div className="content">


          {page ===
            "dashboard" && (

            <Dashboard
              cases={cases}
              onOpenCase={
                setCaseModal
              }
              onOpenEntity={
                setEntityModal
              }
              setPage={
                setPage
              }
            />

          )}


          {page ===
            "cases" && (

            <CasesPage
              cases={cases}
              onOpenCase={
                setCaseModal
              }
              onCreateCase={() =>
                setCreateCaseOpen(
                  true
                )
              }
            />

          )}


          {page ===
            "network" && (

            <NetworkPage
              onOpenEntity={
                setEntityModal
              }
              activeCase={
                cases[0]
              }
            />

          )}


          {page ===
            "entities" && (

            <EntitiesPage
              onOpenEntity={
                setEntityModal
              }
            />

          )}


          {page ===
            "analysis" && (
            <AnalysisPage />
          )}


          {page ===
            "reports" && (
            <ReportsPage />
          )}


          {page ===
            "settings" && (
            <SettingsPage />
          )}

        </div>

      </main>


      {/* =================================================
          CREATE CASE MODAL
          ================================================= */}

      {createCaseOpen && (

        <Modal
          title="Create New Investigation"
          onClose={() =>
            setCreateCaseOpen(
              false
            )
          }
        >

          <div className="create-case-form">


            <div className="form-group">

              <label>
                CASE TITLE
              </label>

              <input
                type="text"
                placeholder="Enter investigation name"
                value={
                  newCase.title
                }
                onChange={(e) =>
                  setNewCase({
                    ...newCase,
                    title:
                      e.target.value,
                  })
                }
              />

            </div>


            <div className="form-row">

              <div className="form-group">

                <label>
                  LOCATION
                </label>

                <input
                  type="text"
                  placeholder="e.g. Hyderabad"
                  value={
                    newCase.location
                  }
                  onChange={(e) =>
                    setNewCase({
                      ...newCase,
                      location:
                        e.target.value,
                    })
                  }
                />

              </div>


              <div className="form-group">

                <label>
                  RISK LEVEL
                </label>

                <select
                  value={
                    newCase.risk
                  }
                  onChange={(e) =>
                    setNewCase({
                      ...newCase,
                      risk:
                        e.target.value,
                    })
                  }
                >

                  <option>
                    Low
                  </option>

                  <option>
                    Medium
                  </option>

                  <option>
                    High
                  </option>

                  <option>
                    Critical
                  </option>

                </select>

              </div>

            </div>


            <div className="form-group">

              <label>
                INVESTIGATION DESCRIPTION
              </label>

              <textarea
                rows="5"
                placeholder="Describe the investigation..."
                value={
                  newCase.description
                }
                onChange={(e) =>
                  setNewCase({
                    ...newCase,
                    description:
                      e.target.value,
                  })
                }
              />

            </div>


            <div className="create-case-info">

              <ShieldAlert
                size={18}
              />

              <div>

                <b>
                  Investigation Workspace
                </b>

                <span>
                  A new case will create
                  a workspace for entities,
                  relationships, evidence
                  and analytical signals.
                </span>

              </div>

            </div>


            <div className="modal-actions">

              <button
                className="btn secondary"
                onClick={() =>
                  setCreateCaseOpen(
                    false
                  )
                }
              >
                Cancel
              </button>


              <button
                className="btn primary"
                onClick={
                  createCase
                }
              >

                <CheckCircle2
                  size={16}
                />

                Create Investigation

              </button>

            </div>

          </div>

        </Modal>

      )}


      {/* =================================================
          CASE DETAILS
          ================================================= */}

      {caseModal && (

        <Modal
          title={
            caseModal.title
          }
          onClose={() =>
            setCaseModal(null)
          }
        >

          <div className="modal-grid">

            <div>

              <span className="modal-label">
                CASE ID
              </span>

              <b>
                {caseModal.id}
              </b>

            </div>


            <div>

              <span className="modal-label">
                RISK
              </span>

              <RiskBadge
                value={
                  caseModal.risk
                }
              />

            </div>


            <div>

              <span className="modal-label">
                STATUS
              </span>

              <StatusBadge
                value={
                  caseModal.status
                }
              />

            </div>


            <div>

              <span className="modal-label">
                LEAD ANALYST
              </span>

              <b>
                {caseModal.lead}
              </b>

            </div>


            <div>

              <span className="modal-label">
                LOCATION
              </span>

              <b>
                {caseModal.location}
              </b>

            </div>


            <div>

              <span className="modal-label">
                ENTITIES
              </span>

              <b>
                {caseModal.entities}
              </b>

            </div>

          </div>


          <div className="modal-section">

            <h3>
              Investigation Overview
            </h3>

            <p>
              {caseModal.description ||
                "This workspace contains graph relationships, entity records, activity timelines and analytical signals associated with this investigation."}
            </p>

          </div>


          <div className="modal-section">

            <h3>
              Network Summary
            </h3>

            <p>
              {caseModal.entities}
              {" "}
              monitored entities and
              {" "}
              {caseModal.links}
              {" "}
              recorded relationships
              are currently associated
              with this investigation.
            </p>

          </div>


          <div className="modal-actions">

            <button
              className="btn secondary"
              onClick={() =>
                downloadCaseFile(
                  caseModal
                )
              }
            >

              <Download
                size={16}
              />

              Download Case File

            </button>


            <button
              className="btn secondary"
              onClick={() =>
                downloadCaseReport(
                  caseModal
                )
              }
            >

              <FileText
                size={16}
              />

              Export Report

            </button>


            <button
              className="btn primary"
              onClick={() => {

                setCaseModal(
                  null
                );

                setPage(
                  "network"
                );

              }}
            >

              <Network
                size={16}
              />

              Open Network

            </button>

          </div>

        </Modal>

      )}


      {/* =================================================
          ENTITY DETAILS
          ================================================= */}

      {entityModal && (

        <Modal
          title={
            entityModal.name
          }
          onClose={() =>
            setEntityModal(null)
          }
        >

          <div className="entity-modal-head">

            <div className="entity-avatar large">

              {entityModal.type ===
              "Person" ? (
                <User size={27} />
              ) : entityModal.type ===
                "Organization" ? (
                <Building2
                  size={27}
                />
              ) : entityModal.type ===
                "Phone" ? (
                <Phone
                  size={27}
                />
              ) : (
                <Globe2
                  size={27}
                />
              )}

            </div>


            <div>

              <span>
                {entityModal.type}
                {" • "}
                {entityModal.id}
              </span>

              <RiskBadge
                value={
                  entityModal.risk
                }
              />

            </div>

          </div>


          <div className="modal-grid">

            <div>

              <span className="modal-label">
                CONNECTIONS
              </span>

              <b>
                {entityModal.connections}
              </b>

            </div>


            <div>

              <span className="modal-label">
                LOCATION
              </span>

              <b>
                {entityModal.location}
              </b>

            </div>


            <div>

              <span className="modal-label">
                LAST SEEN
              </span>

              <b>
                {entityModal.lastSeen}
              </b>

            </div>


            <div>

              <span className="modal-label">
                TAGS
              </span>

              <b>
                {entityModal.tags.join(
                  ", "
                )}
              </b>

            </div>

          </div>


          <div className="modal-section">

            <h3>
              Relationship Summary
            </h3>

            <p>
              This entity is connected
              to multiple monitored
              objects. Review the
              relationship graph and
              source records before
              drawing conclusions.
            </p>

          </div>


          <div className="modal-actions">

            <button
              className="btn secondary"
              onClick={() =>
                setEntityModal(
                  null
                )
              }
            >
              Close
            </button>


            <button
              className="btn primary"
              onClick={() => {

                setEntityModal(
                  null
                );

                setPage(
                  "network"
                );

              }}
            >

              <Network
                size={16}
              />

              View Connections

            </button>

          </div>

        </Modal>

      )}

    </div>
  );
}