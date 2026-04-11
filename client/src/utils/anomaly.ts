interface AnomalyResult {
  mean: number
  stdDev: number
  anomalies: number[]
}

export function detectAnomalies(values: number[], threshold = 2): AnomalyResult {
  if (values.length < 3) {
    return { mean: 0, stdDev: 0, anomalies: [] }
  }

  const mean = values.reduce((sum, v) => sum + v, 0) / values.length

  const variance =
    values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length

  const stdDev = Math.sqrt(variance)

  const anomalies = values.reduce<number[]>((acc, v, i) => {
    if (Math.abs(v - mean) > threshold * stdDev) acc.push(i)
    return acc
  }, [])

  return { mean, stdDev, anomalies }
}