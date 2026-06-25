# NVIDIA Clara & MONAI — Visual Reference Notes for Healthcare AI

This repository contains an interactive, high-fidelity React Flow diagram illustrating the relationship, architecture, and core modules of **NVIDIA Clara** and **MONAI (Medical Open Network for AI)**.

Designed by **Srikanth Nandiraju**, the project visualizes key concepts of AI in medical imaging, digital pathology, pipelines, and genomics acceleration, providing a clear comparison between research-oriented and deployment-oriented healthcare AI frameworks.

---

## 🩺 What is NVIDIA Clara?

**NVIDIA Clara™** is an end-to-end, GPU-accelerated application framework and suite of software libraries designed for the healthcare industry. It enables developers and clinical researchers to build and deploy AI-driven workloads across medical imaging, genomics, and clinical operations.

### Key Pillars of Clara:
1. **Genomics (Clara Parabricks)**:
   * Provides GPU-accelerated secondary analysis of DNA/RNA sequencing data.
   * Delivers standard-setting speedups (up to 30x faster than CPU-only runs) for sequence alignment and variant calling.
2. **Build Your Own Pipelines**:
   * Offers frameworks to integrate custom AI models, utilizing GPU acceleration and optimized runtimes for bioinformatics.
3. **Healthcare Focus & Deployment**:
   * Specifically tailored for clinical workflows, providing production-grade security, logging, and integration interfaces (such as DICOM).
4. **Medical Imaging & Digital Pathology**:
   * Supports complex tissue pattern detection, object detection, and 3D segmentation models.
   * Integrates with external medical viewers (e.g., OHIF, 3D Slicer) to deliver AI outputs in native radiologist/pathologist workspaces.

---

## 🧠 MONAI vs. Clara

A key concept visualized in this diagram is the distinction and synergy between MONAI and Clara:

| Feature | MONAI (Medical Open Network for AI) | NVIDIA Clara |
| :--- | :--- | :--- |
| **Primary Focus** | Deep learning research, model development, and training | Enterprise-grade deployment and clinical delivery |
| **Foundation** | PyTorch-friendly, fully open-source collaborative framework | Optimized containerized pipelines with enterprise support |
| **Key Use Case** | Building, training, and validating medical imaging AI models | Deploying AI pipelines into production clinical environments |
| **Output Type** | Research algorithms, custom models, and modular training scripts | Packaged workflows, containerized microservices (using Holoscan/Clara Deploy) |

---

## 🛠️ Project Architecture & Tech Stack

This project is built using:
* **React** (v19) & **TypeScript**
* **Vite** (for fast packaging and HMR)
* **@xyflow/react** (React Flow v12) for the canvas rendering
* **Lucide React** for modern dashboard iconography
* **Vanilla CSS** with a custom green health-tech design system

### Symmetrical Design & Interactive Controls:
* **Symmetric Grid Layout**: The nodes are placed on a mathematically balanced grid, centered around the Clara platform, with `80px` gaps and consistent card sizing (`290px` × `190px`).
* **Interactive Marching-Ants Edges**: Dotted green lines animate to show the flow of connection from Clara out to the various service cards.
* **Layout Reset**: Includes a dashboard controller overlay in the bottom left containing Zoom In, Zoom Out, Zoom Reset, and a **Reset Layout** button to snap moved nodes back into their symmetric alignment.

---

## 🚀 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 3. Build for Production / GitHub Pages
To compile a production build:
```bash
npm run build
```
This will compile and output the static assets to the `docs/` folder (configured for direct GitHub Pages rendering).
