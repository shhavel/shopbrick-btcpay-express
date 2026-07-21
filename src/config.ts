import { BTCPayConfig } from './types'

const config: BTCPayConfig = {
  BTCPAY_URL: process.env.BTCPAY_URL!,
  BTCPAY_STORE_ID: process.env.BTCPAY_STORE_ID!,
  BTCPAY_API_KEY: process.env.BTCPAY_API_KEY!
}

export default config
