# Proyecto Banco – Spring Boot + Angular (Dockerizado)

Este repositorio contiene una aplicación full-stack compuesta por:

- **Backend:** Spring Boot (Java 21, Gradle, H2)
- **Frontend:** Angular 21 (servido con Nginx)
- **Contenedorización:** Docker y Docker Compose

La solución completa se levanta con un solo comando, sin necesidad de instalar Java, Node o Angular localmente.

---

## 📋 Requisitos

- Docker Desktop instalado y en ejecución
- Docker Compose (incluido en Docker Desktop)

> Probado en Windows 11 con Docker Desktop.

---

## 🚀 Cómo ejecutar el proyecto

Desde la raíz del repositorio:

```bash
docker compose up --build
