FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY ai-service ./ai-service
RUN chmod +x ./secureops-common/mvnw ./ai-service/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../ai-service && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/ai-service/target/*.jar app.jar
EXPOSE 8086
ENTRYPOINT ["java", "-jar", "app.jar"]
