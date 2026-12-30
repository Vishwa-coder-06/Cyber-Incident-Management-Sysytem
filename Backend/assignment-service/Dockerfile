FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY assignment-service ./assignment-service
RUN chmod +x ./secureops-common/mvnw ./assignment-service/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../assignment-service && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/assignment-service/target/*.jar app.jar
EXPOSE 8083
ENTRYPOINT ["java", "-jar", "app.jar"]
