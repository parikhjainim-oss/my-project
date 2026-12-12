type Bucket = { count: number; expiresAt: number }
type BucketStore = Map<string, Bucket>

declare global {
  // This lightweight limiter is useful for local development and single-process deployments.
  var kartlyRateBuckets: BucketStore | undefined
}

const buckets = globalThis.kartlyRateBuckets ?? new Map<string, Bucket>()
if (process.env.NODE_ENV !== 'production') globalThis.kartlyRateBuckets = buckets

export function isRateLimited(request: Request, action: string, limit: number, windowMs: number) {
  const now = Date.now()
  const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local'
  const key = `${action}:${ip}`
  const current = buckets.get(key)

  if (!current || current.expiresAt <= now) {
    buckets.set(key, { count: 1, expiresAt: now + windowMs })
    return false
  }

  current.count += 1
  if (buckets.size > 5000) {
    for (const [bucketKey, bucket] of buckets) if (bucket.expiresAt <= now) buckets.delete(bucketKey)
  }
  return current.count > limit
}
