package id.racik

import org.junit.jupiter.api.Test
import org.springframework.boot.test.context.SpringBootTest

/**
 * Verifies that the Spring context starts.
 *
 * Tests run against in-memory H2 for speed and isolation. Flyway is disabled
 * here because migrations are PostgreSQL-specific; once the first domain
 * migration exists, this should move to Testcontainers so tests exercise the
 * same database engine as production. Tracked in docs/02-scope.md.
 */
@SpringBootTest(
    properties = [
        "spring.datasource.url=jdbc:h2:mem:racik;MODE=PostgreSQL;DB_CLOSE_DELAY=-1",
        "spring.datasource.driver-class-name=org.h2.Driver",
        "spring.datasource.username=sa",
        "spring.datasource.password=",
        "spring.jpa.hibernate.ddl-auto=none",
        "spring.flyway.enabled=false",
    ],
)
class RacikApplicationTests {
    @Test
    fun contextLoads() {
    }
}
