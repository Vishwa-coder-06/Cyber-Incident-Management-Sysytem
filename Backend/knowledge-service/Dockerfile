FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY knowledge-service ./knowledge-service
RUN chmod +x ./secureops-common/mvnw ./knowledge-service/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../knowledge-service && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/knowledge-service/target/*.jar app.jar
EXPOSE 8085
ENTRYPOINT ["java", "-jar", "app.jar"]
