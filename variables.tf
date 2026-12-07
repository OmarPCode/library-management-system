variable "cloudflare_api_token" {
  description = "Cloudflare API token with Workers, Pages and D1 permissions"
  type        = string
  sensitive   = true
}

variable "account_id" {
  description = "Cloudflare account ID"
  type        = string
}

variable "project_name" {
  description = "Base name for the project resources"
  type        = string
  default     = "biblioteca"
}
