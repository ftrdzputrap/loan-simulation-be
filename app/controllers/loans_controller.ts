import Loan from '#models/loan'
import LoanApprovalService from '#services/loan_approval_service'
import { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import Tenor from '#models/tenor'

export default class LoansController {
  async store({ request, response }: HttpContext) {
    const trx = await db.transaction()
    try {
      const payload = request.only(['userId', 'tenorId', 'amount', 'salaryPerMonth'])

      const tenor = await Tenor.findOrFail(payload.tenorId)

      const loan = await Loan.create({
        userId: payload.userId,
        amount: payload.amount,
        salaryPerMonth: payload.salaryPerMonth,

        tenorId: tenor.id,
        tenorMonth: tenor.month,
      })
      await LoanApprovalService.process(loan)

      await trx.commit()

      return response.created(loan)
    } catch (error) {
      await trx.rollback()
      return response.internalServerError({
        message: 'Failed to create loans',
      })
    }
  }
}
