output "d1_dev_id" {
  description = "ID de la base de datos D1 de desarrollo"
  value       = cloudflare_d1_database.biblioteca_dev.id
}

output "d1_prod_id" {
  description = "ID de la base de datos D1 de producción"
  value       = cloudflare_d1_database.biblioteca_prod.id
}

output "frontend_dev_url" {
  description = "URL del frontend de desarrollo"
  value       = "https://${cloudflare_pages_project.frontend_dev.name}.pages.dev"
}

output "frontend_prod_url" {
  description = "URL del frontend de producción"
  value       = "https://${cloudflare_pages_project.frontend_prod.name}.pages.dev"
}
