FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY secureops-common ./secureops-common
COPY user-service ./user-service
RUN chmod +x ./secureops-common/mvnw ./user-service/mvnw && \
    cd secureops-common && ./mvnw install -DskipTests -q && \
    cd ../user-service && ./mvnw package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/user-service/target/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
