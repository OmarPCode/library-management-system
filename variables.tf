variable "cloudflare_api_token" {
  description = "API Token de Cloudflare con permisos de Workers, Pages y D1"
  type        = string
  sensitive   = true
}

variable "account_id" {
  description = "Account ID de Cloudflare"
  type        = string
}

variable "project_name" {
  description = "Nombre base del proyecto"
  type        = string
  default     = "biblioteca"
}
