# FinTechBank — DevOps learning project
Original demo banking app; it does not connect to banks or move real money.

Stack: Node.js/Express API, PostgreSQL, static HTML frontend, Docker, Kubernetes, Terraform (AWS VPC/EKS/ECR/RDS), GitHub Actions.

## Local
1. Copy `.env.example` to `.env` and replace secrets.
2. `docker compose up --build -d`
3. Open http://localhost:3000 ; API health: http://localhost:4000/health
4. Seed demo login: `docker compose exec api npm run seed`
5. Demo login: `demo@fintechbank.local` / `DemoPass!234`

## AWS
Review Terraform files and AWS costs before applying. EKS, worker nodes, NAT Gateway, load balancers and RDS incur charges. Set `terraform/terraform.tfvars` from the example, then run `terraform init`, `terraform validate`, `terraform plan`. Apply only after reviewing the plan.

This is a learning starter, not a regulated banking platform. Never use real customer data or real money. Production requires security/compliance review, KMS-backed secrets, TLS/WAF, audited ledger, idempotency, reconciliation, backup restore tests and operational runbooks.
