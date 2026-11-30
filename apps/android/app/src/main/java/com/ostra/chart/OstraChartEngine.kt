package com.ostra.chart

import kotlin.math.ceil
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min

data class CandleData(
    val timestamp: Long,
    val open: Double,
    val high: Double,
    val low: Double,
    val close: Double,
    val volume: Double,
    val isFinal: Boolean = false
)

data class ViewportBounds(
    var startIndex: Float,
    var endIndex: Float,
    var minPrice: Double,
    var maxPrice: Double,
    var canvasWidth: Float,
    var canvasHeight: Float,
    val paddingRight: Float = 64f,
    val paddingBottom: Float = 24f
)

/**
 * Pure Kotlin Chart Projection & Mathematics Engine.
 * Fully decoupled from Android UI lifecycle for unit testability and deterministic parity.
 */
class OstraChartEngine(
    width: Float,
    height: Float,
    private val precision: Int = 2
) {
    val viewport = ViewportBounds(
        startIndex = 0f,
        endIndex = 50f,
        minPrice = 0.0,
        maxPrice = 100.0,
        canvasWidth = width,
        canvasHeight = height
    )

    private val candles = mutableListOf<CandleData>()

    fun setCandles(newCandles: List<CandleData>) {
        candles.clear()
        candles.addAll(newCandles)
        if (candles.isNotEmpty()) {
            viewport.endIndex = candles.size.toFloat()
            viewport.startIndex = max(0f, candles.size - 50f)
            recalculatePriceBounds()
        }
    }

    fun recalculatePriceBounds() {
        val start = max(0, floor(viewport.startIndex).toInt())
        val end = min(candles.size, ceil(viewport.endIndex).toInt())
        if (start >= end) return

        var minP = Double.MAX_VALUE
        var maxP = Double.MIN_VALUE

        for (i in start until end) {
            val bar = candles[i]
            if (bar.low < minP) minP = bar.low
            if (bar.high > maxP) maxP = bar.high
        }

        val margin = if (maxP > minP) (maxP - minP) * 0.05 else maxP * 0.01
        viewport.minPrice = minP - margin
        viewport.maxPrice = maxP + margin
    }

    fun indexToX(index: Float): Float {
        val chartWidth = viewport.canvasWidth - viewport.paddingRight
        val barCount = viewport.endIndex - viewport.startIndex
        val barWidth = chartWidth / barCount
        return (index - viewport.startIndex) * barWidth + barWidth / 2f
    }

    fun xToIndex(x: Float): Float {
        val chartWidth = viewport.canvasWidth - viewport.paddingRight
        val barCount = viewport.endIndex - viewport.startIndex
        val barWidth = chartWidth / barCount
        return viewport.startIndex + x / barWidth
    }

    fun priceToY(price: Double): Float {
        val chartHeight = viewport.canvasHeight - viewport.paddingBottom
        val range = viewport.maxPrice - viewport.minPrice
        if (range <= 0.0) return chartHeight / 2f
        return (chartHeight * (1.0 - (price - viewport.minPrice) / range)).toFloat()
    }

    fun yToPrice(y: Float): Double {
        val chartHeight = viewport.canvasHeight - viewport.paddingBottom
        val range = viewport.maxPrice - viewport.minPrice
        return viewport.maxPrice - (y.toDouble() / chartHeight) * range
    }

    fun pan(deltaXPixels: Float) {
        val chartWidth = viewport.canvasWidth - viewport.paddingRight
        val barCount = viewport.endIndex - viewport.startIndex
        val barsMoved = (deltaXPixels / chartWidth) * barCount

        viewport.startIndex -= barsMoved
        viewport.endIndex -= barsMoved
        recalculatePriceBounds()
    }

    fun zoom(scaleFactor: Float, focusRatio: Float = 0.5f) {
        val currentBars = viewport.endIndex - viewport.startIndex
        val newBars = max(10f, min(500f, currentBars * scaleFactor))
        val delta = newBars - currentBars

        viewport.startIndex -= delta * focusRatio
        viewport.endIndex += delta * (1f - focusRatio)
        recalculatePriceBounds()
    }
}
