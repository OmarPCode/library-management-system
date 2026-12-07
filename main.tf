terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }
  }
  required_version = ">= 1.5.0"
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

# D1 database - Development
resource "cloudflare_d1_database" "biblioteca_dev" {
  account_id = var.account_id
  name       = "biblioteca-db-dev"
}

# D1 database - Production
resource "cloudflare_d1_database" "biblioteca_prod" {
  account_id = var.account_id
  name       = "biblioteca-db-prod"
}

# Cloudflare Pages - Frontend (Development)
resource "cloudflare_pages_project" "frontend_dev" {
  account_id        = var.account_id
  name              = "biblioteca-frontend-dev"
  production_branch = "develop"
}

# Cloudflare Pages - Frontend (Production)
resource "cloudflare_pages_project" "frontend_prod" {
  account_id        = var.account_id
  name              = "biblioteca-frontend-prod"
  production_branch = "main"
}
