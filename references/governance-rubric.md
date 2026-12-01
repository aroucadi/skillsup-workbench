# Enterprise AI Governance & Regulatory Audit Rubric

This reference encodes the quantitative evaluation criteria and statutory citations for **EU AI Act**, **DORA Article 28**, and **IAS 38 CapEx FinOps** capitalization.

---

## 1. EU AI Act (Regulation EU 2024/1689) Risk Classification Rubric

| Risk Tier | Statutory Basis | Target Use Cases | Mandatory Obligations |
| :--- | :--- | :--- | :--- |
| **Prohibited** | Article 5 | Social scoring, cognitive behavioral manipulation, biometric categorization for sensitive attributes | Immediate cessation; strict ban across EU territory. |
| **High-Risk** | Article 6 & Annex III | Credit scoring, insurance risk underwriting, automated employment screening, critical infrastructure management | CE marking, risk management system (Art. 9), data governance (Art. 10), technical documentation (Art. 11), logging (Art. 12), transparency (Art. 13), human oversight (Art. 14). |
| **General Purpose AI (GPAI)** | Article 51-55 | Large foundation models ($\ge 10^{25}$ FLOPs training compute) | Model documentation, copyright policy, systemic risk evaluation, red-teaming. |
| **Minimal / Low Risk** | Article 50 | Spam filters, AI-enabled gaming, general text summarization | Transparency disclosures (notifying users they interact with an AI system). |

---

## 2. DORA (Regulation EU 2022/2554) Article 28 Resilience Matrix

Financial entities must manage ICT third-party concentration risk when using external AI APIs:

1. **Exit Strategy Plan:** Documented transition plan to alternative provider or internal deployment without operational disruption.
2. **Termination Rights:** Mandatory contractual rights to terminate without penalty upon material regulatory or service breach.
3. **Audit & Inspection:** Direct access and inspection rights for supervisory authorities (ECB, EBA, ACPR, FINMA).
4. **Continuous Monitoring:** Quantitative SLA tracking with automatic failover triggers ($< 2.0\text{s}$ latency breach or $> 0.1\%$ error rate).

---

## 3. IAS 38 Intangible Assets: CapEx Capitalization Criteria

Under **IAS 38.57**, development expenditure on internal AI platforms must be recognized as an intangible balance sheet asset if all 6 criteria are met:

1. **Technical Feasibility:** Completion of functioning proof-of-concept / evaluation pipeline.
2. **Intention to Complete:** Formally approved engineering charter and delivery budget.
3. **Ability to Use or Sell:** Operable within internal business processes or client-facing delivery.
4. **Probable Future Economic Benefits:** Measurable cost reduction or EBITDA expansion.
5. **Availability of Resources:** Adequate engineering, infrastructure, and legal resources to complete.
6. **Reliable Measurement:** Time tracking and cost allocation isolating development from exploratory research.
