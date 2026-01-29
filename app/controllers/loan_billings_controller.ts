import Loan from '#models/loan'
import LoanBilling from '#models/loan_billing'
import { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class LoanBillingsController {
  async show({ params, response }: HttpContext) {
    const loan = await Loan.query().where('id', params.id).preload('user').first()
    const transactions = await LoanBilling.query()
      .where('loanId', params.id)
      .preload('loan')
      .orderBy('id')

    if (!transactions) {
      return response.notFound({ message: 'Loan billing not found' })
    }

    return response.ok({
      message: 'Success get loan billing',
      data: {
        loanInfo: loan,
        transactions,
      },
    })
  }
  async pay({ request, response }: HttpContext) {
    const loanId = request.input('loanId')
    const billingId = request.input('billingId')
    const amount = request.input('amount')

    const trx = await db.transaction()

    try {
      const loanBilling = await LoanBilling.query()
        .where('id', billingId)
        .where('loanId', loanId)
        .where('status', 'BELUM_LUNAS')
        .first()

      if (!loanBilling) {
        return response.notFound({ message: 'Loan billing not found' })
      }

      const totalPaid = Number(loanBilling?.amountPaid) + Number(amount)

      loanBilling.amountPaid = totalPaid

      if (totalPaid >= Number(loanBilling?.amountDue)) {
        loanBilling.amountPaid = loanBilling?.amountDue
        loanBilling.status = 'LUNAS'
      } else {
        loanBilling.status = 'BELUM_LUNAS'
      }

      await loanBilling.save()

      await trx.commit()

      return response.ok(loanBilling)
    } catch (error) {
      await trx.rollback()
      return response.internalServerError({
        message: 'Failed to create loans',
      })
    }
  }
}
