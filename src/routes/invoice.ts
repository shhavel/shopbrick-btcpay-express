// HTTP handlers
import { Request, Response } from 'express'
import { CreateInvoiceRequest } from '../types'
import { btcpayCreateInvoice, btcpayGetInvoice } from '../services/btcpay'
import { calculateCartTotal } from '../utils/cart'
import { buildStatusUrl } from '../utils/url'
import config from '../config'

export async function handleCreateInvoice(req: Request, res: Response): Promise<Response> {
  const body = req.body as CreateInvoiceRequest
  const total = calculateCartTotal(body.cart)

  const invoice = await btcpayCreateInvoice(body, total, config)

  return res.json({
    invoiceId: invoice.id,
    checkoutUrl: invoice.checkoutLink,
    statusUrl: buildStatusUrl(`${req.protocol}://${req.get('host')}`, invoice.id)
  })
}

export async function handleGetInvoice(req: Request, res: Response): Promise<Response> {
  const invoice = await btcpayGetInvoice(req.params.id as string, config)

  return res.json({
    invoiceId: invoice.id,
    status: invoice.status,
    metadata: invoice.metadata
  })
}
