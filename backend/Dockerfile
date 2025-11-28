#build
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app

# Copy pom.xml and download dependencies
COPY pom.xml .
RUN mvn -q dependency:go-offline

# Copy source
COPY src ./src

# Build jar
RUN mvn -q package -DskipTests


#run
FROM eclipse-temurin:17-jre
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

# Correct port
EXPOSE 8000

# Force Spring Boot to use 8000 (optional but safe)
CMD ["java", "-jar", "app.jar", "--server.port=8000"]
