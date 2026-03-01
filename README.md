# BridgeBaseAI-IGNYTE: Immutable Decision Intelligence Infrastructure

---

### **Project Overview**
**BridgeBaseAI** is a specialized governance protocol designed to bridge the gap between high-stakes organizational intent and decentralized accountability. By utilizing agentic workflows and Layer 2 scaling, the system provides a permanent, auditable anchor for autonomous and human-led decisions on the **opBNB Testnet**.

---

### **Technical Architecture**
The system utilizes a modular **"Trust-Stack"** to ensure data integrity across all layers:

* **Interface Layer**: Developed with **Next.js (v0)** to capture structured decision metadata and system inputs.
* **Intelligence Layer**: Orchestrated via **n8n Cloud**, utilizing **Google Gemini-Pro** to conduct real-time compliance audits and risk assessments.
* **Settlement Layer**: Audit results are committed to a **Solidity Smart Contract** on opBNB, providing sub-4s finality and public verifiability.

---

### **Repository Structure**
* **/Frontend**: Next.js source code for the landing page and decision gateway.
* **/Backend**: Solidity smart contract (`BridgeBase.sol`) and n8n workflow export (`workflow.json`).
* **/Assets**: High-fidelity technical evidence of protocol execution.

---

### **Technical Gallery & Audit Trail**

#### **1. System Interaction & Input Capture**
![Interface Overview](https://raw.githubusercontent.com/BridgeBaseAI/IGNYTE-BridgeBaseAI/main/Assets/01-landing-page.PNG)
*Figure 1: BridgeBaseAI primary interface for organizational decision intelligence.*

![Decision Input](https://raw.githubusercontent.com/BridgeBaseAI/IGNYTE-BridgeBaseAI/main/Assets/02-decision-input.PNG)
*Figure 2: Capture of high-stakes decision intent via secure system prompt.*

#### **2. Protocol Handshake & AI Orchestration**
![Protocol Success](https://raw.githubusercontent.com/BridgeBaseAI/IGNYTE-BridgeBaseAI/main/Assets/03-protocol-success.PNG)
*Figure 3: Synchronous verification between the client interface and the audit bridge.*

![n8n Workflow](https://raw.githubusercontent.com/BridgeBaseAI/IGNYTE-BridgeBaseAI/main/Assets/04-n8n-workflow-audit.PNG)
*Figure 4: Automated audit logic execution utilizing Google Gemini-Pro.*

#### **3. Blockchain Settlement (opBNB Proof)**
![On-Chain Logs](https://raw.githubusercontent.com/BridgeBaseAI/IGNYTE-BridgeBaseAI/main/Assets/05-onchain-event-log.PNG)
*Figure 5: Cryptographic proof of 'DecisionLogged' event containing the AI audit outcome.*

![Blockchain Explorer](https://raw.githubusercontent.com/BridgeBaseAI/IGNYTE-BridgeBaseAI/main/Assets/06-blockchain-explorer.PNG)
*Figure 6: Transaction history and finality confirmation on the opBNB Testnet.*

---

### **Smart Contract Specifications**
* **Network**: opBNB Testnet
* **Contract Address**: `0x373eE0b84E3A4114D5e4F57e01D8d79B5B7E9829`
* **Primary Method**: `logAudit(string decision, bool compliance)`

---

### **Compliance & Legal Disclosures**
This submission adheres to the Ignyte Challenges Binding Agreement:
* **Originality**: All source code and logic are original and created specifically for this challenge.
* **Tooling**: Utilizes authorized automated machine learning tools (Google Gemini).
* **Data Use**: Exclusively uses publicly available data for protocol testing.
* **License**: The participant grants Ignyte Challenges a non-exclusive license to use the winning submission.
