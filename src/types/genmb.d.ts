export {}

declare global {
  interface Window {
    genmb: {
      contactForm: {
        submit: (payload: {
          name: string
          email: string
          subject?: string
          message: string
        }) => Promise<{ success: boolean }>
      }
      kv: {
        get: (key: string) => Promise<unknown | null>
        set: (key: string, value: unknown) => Promise<void>
        delete: (key: string) => Promise<{ deleted: boolean }>
        list: (prefix: string) => Promise<{ data: Array<{ key: string; value: unknown }>; total: number }>
        increment: (key: string, by?: number) => Promise<number>
      }
    }
  }
}
