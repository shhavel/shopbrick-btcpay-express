import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { handleCreateInvoice, handleGetInvoice } from './routes/invoice'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (_req, res) => { res.json({ service: 'shopbrick-btcpay-express', version: '1.0.0' }) })
app.get('/health', (_req, res) => { res.json({ status: 'ok' }) })
app.post('/invoice', handleCreateInvoice)
app.get('/invoice/:id', handleGetInvoice)

app.use((_req, res) => { res.status(404).json({ error: 'Not found' }) })

const PORT = Number(process.env.PORT) || 8787

app.listen(PORT, () => {
  console.log(`shopbrick-btcpay-express listening on http://localhost:${PORT}`)
})
