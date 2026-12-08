/**
 * Waits for an element matching the selector to appear in the DOM
 * @param selector CSS selector to wait for
 * @param timeout Maximum time to wait in milliseconds
 * @returns Promise resolving to the found element
 */
export const waitForSelector = (selector: string, timeout = 5000) => {
  return new Promise<any>((resolve, reject) => {
    const interval = setInterval(() => {
      const element = document.querySelector(selector)
      if (element) {
        clearInterval(interval)
        resolve(element)
      }
    }, 100)

    setTimeout(() => {
      clearInterval(interval)
      reject(new Error(`Element not found within ${timeout}ms`))
    }, timeout)
  })
}

export const sleep = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
