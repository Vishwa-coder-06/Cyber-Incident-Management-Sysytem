FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY incident-service ./incident-service
RUN chmod +x ./secureops-common/mvnw ./incident-service/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../incident-service && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/incident-service/target/*.jar app.jar
EXPOSE 8082
ENTRYPOINT ["java", "-jar", "app.jar"]
