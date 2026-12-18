import { preview } from 'vite'
export default async function setup() {
  const server = await preview({ base: '/forma-ui/', preview: { host: '127.0.0.1', port: 4291, strictPort: true } })
  return async () => {
    await server.close()
  }
}
