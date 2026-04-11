interface Point {
  x: number
  y: number
}

export function lttb(data: Point[], threshold: number): Point[] {
  const dataLength = data.length

  if (threshold >= dataLength || threshold <= 0) return data

  const sampled: Point[] = []
  let sampledIndex = 0

  const every = (dataLength - 2) / (threshold - 2)

  let a = 0
  let maxAreaPoint: Point = data[0]!
  let nextA = 0

  sampled[sampledIndex++] = data[a]!

  for (let i = 0; i < threshold - 2; i++) {
    let avgX = 0
    let avgY = 0
    let avgRangeStart = Math.floor((i + 1) * every) + 1
    let avgRangeEnd   = Math.floor((i + 2) * every) + 1

    avgRangeEnd = avgRangeEnd < dataLength ? avgRangeEnd : dataLength

    const avgRangeLength = avgRangeEnd - avgRangeStart

    for (; avgRangeStart < avgRangeEnd; avgRangeStart++) {
      avgX += data[avgRangeStart]!.x
      avgY += data[avgRangeStart]!.y
    }

    avgX /= avgRangeLength
    avgY /= avgRangeLength

    let rangeOffs  = Math.floor((i + 0) * every) + 1
    const rangeTo  = Math.floor((i + 1) * every) + 1

    const pointAX = data[a]!.x
    const pointAY = data[a]!.y

    let maxArea = -1

    for (; rangeOffs < rangeTo; rangeOffs++) {
      const area = Math.abs(
        (pointAX - avgX) * (data[rangeOffs]!.y - pointAY) -
        (pointAX - data[rangeOffs]!.x) * (avgY - pointAY)
      ) * 0.5

      if (area > maxArea) {
        maxArea = area
        maxAreaPoint = data[rangeOffs]!
        nextA = rangeOffs
      }
    }

    sampled[sampledIndex++] = maxAreaPoint
    a = nextA
  }

  sampled[sampledIndex++] = data[dataLength - 1]!

  return sampled
}