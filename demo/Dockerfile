# =========================
# Etapa 1: Build con Gradle
# =========================
FROM gradle:8.14-jdk21 AS build

WORKDIR /home/gradle/project

COPY build.gradle settings.gradle ./
COPY gradle ./gradle
RUN gradle dependencies --no-daemon

COPY src ./src
RUN gradle clean bootJar --no-daemon


# =========================
# Etapa 2: Runtime
# =========================
FROM eclipse-temurin:21-jre-alpine

ENV TZ=America/Guayaquil
RUN apk add --no-cache tzdata

WORKDIR /app

COPY --from=build /home/gradle/project/build/libs/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java","-jar","/app/app.jar"]
