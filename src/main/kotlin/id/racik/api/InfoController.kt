package id.racik.api

import org.springframework.beans.factory.annotation.Value
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.time.Instant

/**
 * Smoke endpoint used to verify that the application is wired and reachable.
 * It intentionally holds no domain logic.
 */
@RestController
@RequestMapping("/api/v1")
class InfoController(
    @Value("\${info.app.name:racik}") private val name: String,
    @Value("\${info.app.description:}") private val description: String,
) {
    @GetMapping("/info")
    fun info(): InfoResponse = InfoResponse(
        name = name,
        description = description,
        time = Instant.now().toString(),
    )
}

data class InfoResponse(
    val name: String,
    val description: String,
    val time: String,
)
