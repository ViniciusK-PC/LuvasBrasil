# Como a Vercel monta e liga a API.
FROM maven:3.9-eclipse-temurin-21 AS montagem
WORKDIR /api
COPY pom.xml .
RUN mvn -q dependency:go-offline
COPY src src
RUN mvn -q package -DskipTests && java -Djarmode=tools -jar target/api-0.1.0.jar extract --destination app

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=montagem /api/app .
ENV UPLOADS=/tmp/uploads ACEITA_FOTOS=false

# Liga e desliga uma vez, sem banco, para guardar as classes já preparadas: depois a API acorda mais rápido.
RUN BANCO_URL=jdbc:postgresql://localhost/nenhum BANCO_USUARIO=nenhum BANCO_SENHA=nenhuma \
    ADMIN_EMAIL=ninguem ADMIN_SENHA=nenhuma JWT_SEGREDO=so-para-montar-o-pacote-nao-vale-nada \
    java -Xlog:cds=off -Xlog:cds+dynamic=off -XX:ArchiveClassesAtExit=api.jsa -Dspring.context.exit=onRefresh \
    -Dspring.flyway.enabled=false -Dspring.jpa.properties.hibernate.boot.allow_jdbc_metadata_access=false \
    -Dspring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect -jar api-0.1.0.jar

CMD ["java", "-XX:SharedArchiveFile=api.jsa", "-XX:TieredStopAtLevel=1", "-jar", "api-0.1.0.jar"]
