import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'

export default class UsersController {
  async index({ response }: HttpContext) {
    const users = await User.query().select('id', 'fullName', 'email')

    return response.ok({
      message: 'Success get users',
      data: users,
    })
  }

  async show({ params, response }: HttpContext) {
    const user = await User.find(params.id)

    if (!user) {
      return response.notFound({
        message: 'User not found',
      })
    }

    return response.ok({
      message: 'Success get user',
      data: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      },
    })
  }
}
