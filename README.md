# Library Management System - Infrastructure

Terraform code that creates the Cloudflare infrastructure for the [Library Management System](https://github.com/OmarPCode/library-management-system).

## What it creates

| Resource | Name | Environment |
|---|---|---|
| Cloudflare D1 database | `biblioteca-db-dev` | Development |
| Cloudflare D1 database | `biblioteca-db-prod` | Production |
| Cloudflare Pages project | `biblioteca-frontend-dev` | Development (deploys from `develop`) |
| Cloudflare Pages project | `biblioteca-frontend-prod` | Production (deploys from `main`) |

The backend Workers are not created here. The application's CI/CD pipeline deploys them with Wrangler.

## Files

| File | Description |
|---|---|
| `main.tf` | Cloudflare provider and the four resources |
| `variables.tf` | Input variables: API token, account ID and project name |
| `outputs.tf` | Database IDs and frontend URLs |
| `terraform.tfvars.example` | Template for your own values |

## Requirements

- [Terraform 1.5+](https://developer.hashicorp.com/terraform/install)
- A Cloudflare account and an API token with **Workers Scripts: Edit**, **Cloudflare Pages: Edit** and **D1: Edit** permissions

## Usage

```bash
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your API token and account ID

terraform init
terraform plan
terraform apply
```

When it finishes, Terraform prints:

| Output | Description |
|---|---|
| `d1_dev_id` | ID of the development database |
| `d1_prod_id` | ID of the production database |
| `frontend_dev_url` | URL of the development frontend |
| `frontend_prod_url` | URL of the production frontend |

Copy the two database IDs into `backend/wrangler.toml` in the application repository. The [Getting Started](https://github.com/OmarPCode/library-management-system/wiki/Getting-Started) guide explains the rest of the setup.

To remove everything:

```bash
terraform destroy
```

> `terraform.tfvars` and the Terraform state files are ignored by Git because they contain secrets. Never commit them.
