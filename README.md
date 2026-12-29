<div align="center">

# Md Irshad — Portfolio

### Lead AI Platform & MLOps Engineer

**🌐 Live site: [abdusirshad.github.io/portfolio](https://abdusirshad.github.io/portfolio)**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/md-irshad-devops/)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:abdusirshad@gmail.com)
[![CKA](https://img.shields.io/badge/CKA-Certified-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)](https://www.cncf.io/certification/cka/)
[![AZ-104](https://img.shields.io/badge/AZ--104-Certified-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://learn.microsoft.com/en-us/certifications/azure-administrator/)

</div>

---

This repository hosts my portfolio website (static HTML, CSS and JavaScript in `index.html`, `style.css` and `app.js`, served via GitHub Pages) and my resume. The projects below each live in their **own repository** — every one is runnable and CI-green.

## About

Lead AI Platform & MLOps Engineer with **7+ years** building and operating cloud infrastructure for banking and fintech. Architect and owner of a dual-cloud **Foundation Model platform** on AKS and EKS at **SiriusAI**, with Argo orchestration and scale-to-zero GPU pools, and lead of four engineers delivering AI platforms on Kubernetes, including for First Abu Dhabi Bank.

- **Specialties:** Kubernetes (EKS/AKS), Argo Workflows, GPU scheduling, Terraform IaC, CI/CD & GitOps, MLOps, DevSecOps, SRE, FinOps
- **Certifications:** CKA · Azure Administrator (AZ-104) · Azure Fundamentals (AZ-900)
- **Open to:** Remote lead and senior Cloud / DevOps / Platform / MLOps / DevSecOps roles (UAE · Europe · UK · US · Australia)

## Enterprise Projects

Private work, described on the [live site](https://abdusirshad.github.io/portfolio/#projects) (architecture diagrams are private and shared on request): Foundation Model Platform, NUMO SDLC, Next-Best-Action Platform, Credit-Risk Feature Platform, AI Code Review Service, Enterprise LLM Gateway, and Hub-and-Spoke Hybrid Network.

Case study: [Scaling GPU pools to zero on two clouds](https://abdusirshad.github.io/portfolio/case-studies/gpu-scale-to-zero/)

## Open Source Projects

Each repo is runnable with a green CI pipeline — clone and follow the Quickstart.

| Project | What it demonstrates | Stack |
|---|---|---|
| 🏗️ [terraform-multicloud-hub-spoke](https://github.com/abdusirshad/terraform-multicloud-hub-spoke) | Reusable Terraform module library for multi-cloud (Azure + AWS) hub-and-spoke networking with AKS; fmt/validate/tflint CI | Terraform, Azure, AWS |
| 🔁 [gitops-cicd-platform](https://github.com/abdusirshad/gitops-cicd-platform) | GitHub Actions → GHCR → Argo CD App-of-Apps → Kustomize overlays + Argo Rollouts canary, kube-prometheus-stack, k6 load tests; runs on kind | Argo CD, Argo Rollouts, Kustomize |
| 🔒 [devsecops-pipeline](https://github.com/abdusirshad/devsecops-pipeline) | 9-stage security pipeline — Gitleaks, Semgrep, Trivy, Checkov, OPA/Conftest, SBOM, cosign signing — on a real sample app | GitHub Actions, Trivy, OPA |
| 🤖 [mlops-platform-k8s](https://github.com/abdusirshad/mlops-platform-k8s) | Train → MLflow registry (accuracy gate) → FastAPI serving on Kubernetes, with Prometheus/Grafana model-serving observability | MLflow, Kubernetes, FastAPI |
| 📊 [observability-stack](https://github.com/abdusirshad/observability-stack) | One-command Prometheus + Grafana + Alertmanager with multi-window burn-rate SLO alerts and provisioned dashboards | Prometheus, Grafana, Alertmanager |
| 🔍 [rag-knowledge-search](https://github.com/abdusirshad/rag-knowledge-search) | Reference RAG platform: FastAPI + hybrid retrieval (FAISS + BM25) + reranking with citations; runs offline, OpenAI/Pinecone optional | RAG, FAISS, FastAPI |
| 🚀 [cicd-pipeline-templates](https://github.com/abdusirshad/cicd-pipeline-templates) | Reusable CI/CD templates — GitHub Actions reusable workflows + GitLab CI + Jenkins shared library, demonstrated on a sample app | GitHub Actions, GitLab CI, Jenkins |

## Experience

- **SiriusAI** — Lead AI Platform & MLOps Engineer; Foundation Model platform on AKS and EKS, an AI code review product, a credit-risk batch platform, NUMO SDLC for First Abu Dhabi Bank, Terraform for Azure and AWS, and Trivy gates across 53 pipelines.
- **Biz2Credit** — Senior DevOps Engineer; EKS clusters hosting 50+ microservices, a 99.99% availability SLA, 750+ Linux servers, and $200K+ annual savings with Karpenter and S3 lifecycle policies.
- **Tata Consultancy Services** — DevOps Engineer; led a financial client's first AWS deployment of the BaNCS core banking system.

---

<div align="center">
<i>Open to remote lead and senior Cloud / DevOps / Platform / MLOps / DevSecOps roles — UAE 🇦🇪 · Europe 🇪🇺 · UK 🇬🇧 · US 🇺🇸 · Australia 🇦🇺</i>
</div>
