import Loan from '#models/loan'
import Tenor from '#models/tenor'
import { HttpContext } from '@adonisjs/core/http'
import { getPagination } from '../helpers/pagination.js'

export default class TenorsController {
  async index({ response, request }: HttpContext) {
    const { page, limit } = getPagination(request)
    const isAll = request.input('type')

    const paginator = await Tenor.paginateList(page, limit)

    if (isAll) {
      const data = await Tenor.all()
      return response.ok({
        message: 'Success get tenors',
        data,
      })
    }

    return response.ok({
      message: 'Success get tenors',
      data: paginator.all(),
      meta: paginator.getMeta(),
    })
  }

  async show({ params, response }: HttpContext) {
    const tenor = await Tenor.find(params.id)

    if (!tenor) {
      return response.notFound({ message: 'Tenor not found' })
    }

    return response.ok({
      message: 'Success get tenor',
      data: tenor,
    })
  }

  async store({ request, response }: HttpContext) {
    const payload = request.only(['month'])

    const tenor = await Tenor.create(payload)

    return response.created(tenor)
  }

  async update({ params, request, response }: HttpContext) {
    const tenor = await Tenor.find(params.id)

    if (!tenor) {
      return response.notFound({ message: 'Tenor not found' })
    }

    tenor.merge(request.only(['month']))
    await tenor.save()

    return response.ok(tenor)
  }

  async destroy({ params, response }: HttpContext) {
    const hasLoan = await Loan.query().where('tenor_id', params.id).first()

    if (hasLoan) {
      return response.badRequest({
        message: 'Tenor is used by loan and cannot be deleted',
      })
    }

    const tenor = await Tenor.find(params.id)

    if (!tenor) {
      return response.notFound({ message: 'Tenor not found' })
    }

    await tenor.delete()

    return response.ok(tenor)
  }
}
