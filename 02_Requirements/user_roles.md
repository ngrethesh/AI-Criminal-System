# User Roles and Permissions

## 1. Overview

The AI-Powered Criminal Network Analysis System will use role-based access control (RBAC) to ensure that users can access only the functionality and information required for their responsibilities.

The system will follow:

- Least-privilege access
- Secure authentication
- Role-based authorization
- Case-level access control
- Data-level restrictions
- Audit logging
- Separation of responsibilities

## 2. Investigator

Investigators are the primary operational users of the system.

### Investigator Duties

Investigators can:

- Create investigation cases
- View assigned cases
- Update authorized cases
- Add investigation notes
- Search entities
- View authorized entities
- Create authorized relationships
- Explore criminal-network graphs
- Run graph analysis
- Review AI-generated findings
- Analyze timelines
- Analyze geographic information
- View authorized evidence
- Verify evidence integrity
- Generate investigation reports
- Review alerts

### Investigator Restrictions

Investigators cannot:

- Manage system administrators
- Change system-wide security policies
- Modify other users' roles without authorization
- Access cases outside their permissions
- Modify protected audit records
- Alter blockchain integrity records

## 3. Intelligence Analyst

Intelligence Analysts focus on data analysis and network intelligence.

### Intelligence Analyst Duties

Analysts can:

- Search authorized datasets
- Analyze entities
- Analyze relationships
- Build investigation networks
- Run graph algorithms
- Detect communities
- Analyze network centrality
- Perform anomaly analysis
- Perform timeline analysis
- Perform geographic analysis
- Run authorized AI analysis
- Review AI findings
- Compare networks
- Generate intelligence reports

### Intelligence Analyst Restrictions

Analysts cannot:

- Modify system security settings
- Assign administrative roles
- Delete protected audit records
- Access unauthorized cases
- Change blockchain integrity records

## 4. Senior Investigator

Senior Investigators supervise investigations and review analytical findings.

### Senior Investigator Duties

Senior Investigators can:

- View assigned investigations
- Review investigation cases
- Assign or reassign authorized investigators
- Review entities
- Review relationships
- Review network analysis
- Review AI findings
- Review evidence metadata
- Review evidence-integrity status
- Approve investigation findings where applicable
- Review investigation reports
- Review investigation history
- Monitor investigation progress

### Senior Investigator Restrictions

Senior Investigators cannot:

- Modify system infrastructure without administrative authorization
- Modify protected audit records
- Bypass access-control policies
- Alter blockchain integrity records

## 5. System Administrator

System Administrators maintain the technical operation of the platform.

### System Administrator Duties

System Administrators can:

- Create user accounts
- Disable user accounts
- Manage system configuration
- Manage application services
- Configure system settings
- Monitor application health
- Manage backups
- Manage recovery operations
- Manage approved integrations
- Monitor system resources

### System Administrator Restrictions

System Administrators should not automatically receive unrestricted access to sensitive investigation information.

Access to investigative information should be granted only when explicitly authorized.

## 6. Security Administrator

Security Administrators are responsible for system security.

### Security Administrator Duties

Security Administrators can:

- Monitor authentication events
- Monitor security events
- Review suspicious access attempts
- Configure security policies
- Manage security settings
- Review audit logs
- Investigate security incidents
- Manage security controls
- Review access permissions
- Support vulnerability management

### Security Administrator Restrictions

Security Administrators should not modify investigative findings without appropriate authorization.

## 7. Data Administrator

Data Administrators manage authorized investigative data.

### Data Administrator Duties

Data Administrators can:

- Import datasets
- Validate data
- Clean data
- Normalize data
- Manage data sources
- Review data quality
- Resolve duplicate records
- Manage data-provenance information
- Monitor data-processing jobs
- Review import errors

### Data Administrator Restrictions

Data Administrators cannot automatically access every investigation simply because they manage data infrastructure.

Investigative access must follow authorization policies.

## 8. Auditor

Auditors review system activities for accountability and compliance.

### Auditor Duties

Auditors can:

- View audit logs
- Search audit records
- Review user activities
- Review access events
- Review case activity history
- Review evidence-access history
- Review blockchain verification records
- Review administrative activities
- Generate audit reports

### Auditor Restrictions

Auditors should normally have read-only access to operational data and audit information.

They should not modify investigation records or audit records.

## 9. Developer and Maintainer

Developers and maintainers build and maintain the software.

### Developer Duties

Developers can:

- Develop application code
- Maintain frontend components
- Maintain backend services
- Develop AI modules
- Develop graph-analysis modules
- Maintain database schemas
- Maintain APIs
- Maintain blockchain components
- Fix software defects
- Write automated tests
- Improve system performance
- Maintain documentation

### Developer Restrictions

Developers should:

- Use synthetic or authorized development data
- Avoid unnecessary access to production investigation data
- Never expose confidential investigation information
- Never commit sensitive data or credentials to source control

## 10. Security and Compliance Team

The Security and Compliance Team ensures that the system follows required security and governance practices.

### Security and Compliance Duties

They can:

- Review security controls
- Review privacy controls
- Review access policies
- Perform compliance assessments
- Review audit information
- Review data-retention policies
- Review security incidents
- Recommend security improvements
- Review system risks

## 11. Government and Authorized Law-Enforcement Authority

Authorized government or law-enforcement authorities may define operational and governance requirements.

### Authority Responsibilities

They may:

- Define investigation requirements
- Define security requirements
- Define access policies
- Define data-governance requirements
- Review system capabilities
- Establish operational procedures
- Establish compliance requirements

## 12. Permission Categories

The system will organize permissions into categories.

### Case Permissions

Possible permissions:

- Create case
- View case
- Update case
- Close case
- Assign case
- Reopen case
- Export case

### Entity Permissions

Possible permissions:

- Create entity
- View entity
- Update entity
- Delete entity
- Search entity
- Export entity

### Relationship Permissions

Possible permissions:

- Create relationship
- View relationship
- Update relationship
- Delete relationship
- Analyze relationship

### Evidence Permissions

Possible permissions:

- Register evidence
- View evidence
- Update evidence metadata
- Verify evidence
- Generate evidence hash
- View integrity record
- Export authorized evidence metadata

### AI Permissions

Possible permissions:

- Run AI analysis
- View AI findings
- Review AI findings
- Approve findings
- Reject findings
- Add review comments

### Graph Permissions

Possible permissions:

- Build network
- View network
- Expand network
- Run graph analytics
- Save graph views
- Export authorized graph data

### Blockchain Permissions

Possible permissions:

- Register evidence hash
- View blockchain record
- Verify evidence integrity
- View blockchain transaction history

### Reporting Permissions

Possible permissions:

- Generate reports
- View reports
- Export reports
- Generate audit reports

## 13. Role Permission Summary

| Role | Cases | Entities | Graph Analysis | AI | Evidence | Blockchain | Administration | Audit |
| Investigator | Full assigned | Full assigned | Yes | Review/Run | Authorized | Verify | No | Own activity |
| Intelligence Analyst | View/Analyze | Analyze | Full | Run/Review | Authorized | Verify | No | Limited |
| Senior Investigator | Full assigned | Full assigned | Full | Review/Run | Review | Verify | Limited | Review |
| System Administrator | Administrative | Administrative | Limited | Limited | Restricted | Restricted | Full | System |
| Security Administrator | Limited | Limited | Limited | Limited | Restricted | Restricted | Security | Full security |
| Data Administrator | Data-related | Data-related | Processing | Limited | Metadata | Limited | Data | Data |
| Auditor | Read-only | Read-only | Read-only | Review | Review | Review | No | Full audit |
| Developer/Maintainer | Development | Development | Development | Development | Synthetic/Authorized | Development | Technical | Technical |
| Security & Compliance | Review | Review | Review | Review | Review | Review | Security review | Full review |

## 14. Access Control Principles

The system shall follow these principles:

### Least Privilege

Users should receive only the permissions required for their responsibilities.

### Need to Know

Sensitive information should only be accessible when required for an authorized task.

### Separation of Responsibilities

Critical operations should not depend on a single unrestricted user.

### Case-Based Access

Where required, access should be restricted to assigned investigations.

### Auditability

Important actions must be recorded.

### Human Oversight

AI-generated analytical findings must remain subject to authorized human review.

## 15. Authentication Requirements

All users with protected access shall authenticate before accessing restricted functionality.

Authentication should include:

- Secure username or email
- Password authentication
- Password hashing
- Token-based authentication
- Token expiration
- Session controls
- Failed-login monitoring

Multi-factor authentication may be introduced as an advanced security feature.

## 16. Authorization Requirements

After authentication, the system shall determine whether the user is authorized to perform the requested operation.

Authorization should consider:

- User role
- Permission
- Case assignment
- Resource ownership
- Data sensitivity
- Investigation status

## 17. Sensitive Data Access

Sensitive investigation information should receive additional protection.

The system should support:

- Restricted entity access
- Restricted evidence access
- Case-level permissions
- Audit logging
- Controlled exports
- Secure file handling

## 18. AI Access Control

AI analysis may expose sensitive investigative information.

Therefore:

- Only authorized users may run AI analysis.
- AI results must respect data-access permissions.
- AI results should not expose restricted information.
- Important AI operations should be logged.
- AI findings should support human review.

## 19. Blockchain Access Control

Blockchain operations shall be restricted to authorized users and services.

The system shall control:

- Evidence-hash registration
- Blockchain verification
- Transaction inspection
- Integrity-record access

Users should not be allowed to directly manipulate protected integrity records.

## 20. Audit Access

Audit information shall be protected from unauthorized modification.

The system should provide:

- Read-only audit access for auditors
- Security-admin access for security investigations
- Administrative access according to policy
- Audit records for important actions

## 21. Account Security

The system should support:

- Strong password policies
- Password hashing
- Account lockout
- Session expiration
- Token expiration
- Failed-login monitoring
- Secure logout
- Optional multi-factor authentication

## 22. Role Assignment

Only authorized administrators should be able to assign or change user roles.

Role changes shall:

- Require authorization
- Be recorded in the audit trail
- Include timestamp
- Include the administrator performing the action
- Include previous and new role information where appropriate

## 23. Permission Review

User permissions should be periodically reviewed.

The system should support:

- Permission review
- Role review
- Account review
- Access-history review
- Removal of unnecessary permissions

## 24. Human Oversight

No role should allow AI to make final legal decisions.

The system shall not automatically:

- Declare a person guilty
- Make judicial decisions
- Replace investigators
- Replace authorized legal authorities

AI and analytical results are decision-support information.

## 25. Role Management Goal

The role-management system should provide a balance between:

```text
Security
   +
Operational Access
   +
Least Privilege
   +
Accountability
   +
Human Oversight
