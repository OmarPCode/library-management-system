output "d1_dev_id" {
  description = "ID of the development D1 database"
  value       = cloudflare_d1_database.biblioteca_dev.id
}

output "d1_prod_id" {
  description = "ID of the production D1 database"
  value       = cloudflare_d1_database.biblioteca_prod.id
}

output "frontend_dev_url" {
  description = "URL of the development frontend"
  value       = "https://${cloudflare_pages_project.frontend_dev.name}.pages.dev"
}

output "frontend_prod_url" {
  description = "URL of the production frontend"
  value       = "https://${cloudflare_pages_project.frontend_prod.name}.pages.dev"
}
