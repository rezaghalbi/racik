package id.racik

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication

@SpringBootApplication
class RacikApplication

fun main(args: Array<String>) {
	runApplication<RacikApplication>(*args)
}
