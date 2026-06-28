export async function withRetry<T>(
    fn: () => Promise<T>,
    retries = 3,
    delayMs = 2000
): Promise<T> {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            return await fn();
        } catch (err: any) {
            const isRetryable = err?.status === 503 || err?.status === 429;
            if (!isRetryable || attempt === retries) {
                throw err;
            }
            console.log(`Gemini call failed (attempt ${attempt}/${retries}), retrying in ${delayMs}ms...`);
            await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
    }
    throw new Error("Retry logic exhausted unexpectedly");
}