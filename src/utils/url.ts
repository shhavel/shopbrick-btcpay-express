// export function buildStatusUrl(req: any, invoiceId: string): string {
//   const origin = `${req.protocol}://${req.get('host')}`

//   return `${origin}/invoice/${invoiceId}`
// }

export function buildStatusUrl(origin: string, invoiceId: string): string {
  return `${origin}/invoice/${invoiceId}`
}
