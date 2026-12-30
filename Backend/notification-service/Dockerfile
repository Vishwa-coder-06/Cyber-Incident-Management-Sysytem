FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY notification-service ./notification-service
RUN chmod +x ./secureops-common/mvnw ./notification-service/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../notification-service && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/notification-service/target/*.jar app.jar
EXPOSE 8084
ENTRYPOINT ["java", "-jar", "app.jar"]
