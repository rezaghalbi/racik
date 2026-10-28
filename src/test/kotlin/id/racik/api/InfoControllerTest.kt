package id.racik.api

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

class InfoControllerTest {
    private val controller = InfoController(
        name = "racik",
        description = "F&B POS with recipe-level costing",
    )

    @Test
    fun `returns the configured application name`() {
        assertEquals("racik", controller.info().name)
    }

    @Test
    fun `returns an ISO-8601 timestamp`() {
        val time = controller.info().time
        assertTrue(time.endsWith("Z"), "expected an UTC timestamp, got $time")
    }
}
