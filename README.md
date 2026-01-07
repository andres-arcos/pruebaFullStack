# Proyecto Banco – Spring Boot + Angular (Dockerizado)

Este repositorio contiene una aplicación full-stack compuesta por:

- **Backend:** Spring Boot (Java 21, Gradle, H2)
- **Frontend:** Angular 21 (servido con Nginx)
- **Contenedorización:** Docker y Docker Compose

Los test del backend son:

com/desa/demo/service/impl/CuentaServiceImplTest.java
com/desa/demo/service/impl/MovimientoServiceImplTest.java

Los test del front son:
src\app\services\movimiento.service.spec.ts
src\app\services\cuenta.service.spec.ts
src\app\services\cliente.service.spec.ts

La solución completa se levanta con un solo comando, sin necesidad de instalar Java, Node o Angular localmente.

Git Clone:
git clone https://github.com/andres-arcos/pruebaFullStack.git
 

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
