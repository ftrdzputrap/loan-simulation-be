import TransactionLoan from '#models/transaction_loan'
import { HttpContext } from '@adonisjs/core/http'
import { getPagination } from '../helpers/pagination.js'

export default class TransactionLoansController {
  async index({ response, request }: HttpContext) {
    const { page, limit } = getPagination(request)

    const paginator = await TransactionLoan.paginateList(page, limit)

    return response.ok({
      message: 'Success get transaction loans',
      data: paginator.all(),
      meta: paginator.getMeta(),
    })
  }
}
