FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY audit-service ./audit-service
RUN chmod +x ./secureops-common/mvnw ./audit-service/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../audit-service && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/audit-service/target/*.jar app.jar
EXPOSE 8087
ENTRYPOINT ["java", "-jar", "app.jar"]
