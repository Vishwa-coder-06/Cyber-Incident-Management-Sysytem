FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY api-gateway ./api-gateway
RUN chmod +x ./secureops-common/mvnw ./api-gateway/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../api-gateway && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/api-gateway/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
