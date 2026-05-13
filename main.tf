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

# Base de datos D1 - Desarrollo
resource "cloudflare_d1_database" "biblioteca_dev" {
  account_id = var.account_id
  name       = "biblioteca-db-dev"
}

# Base de datos D1 - Producción
resource "cloudflare_d1_database" "biblioteca_prod" {
  account_id = var.account_id
  name       = "biblioteca-db-prod"
}

# Cloudflare Pages - Frontend Dev
resource "cloudflare_pages_project" "frontend_dev" {
  account_id        = var.account_id
  name              = "biblioteca-frontend-dev"
  production_branch = "develop"
}

# Cloudflare Pages - Frontend Prod
resource "cloudflare_pages_project" "frontend_prod" {
  account_id        = var.account_id
  name              = "biblioteca-frontend-prod"
  production_branch = "main"
}
