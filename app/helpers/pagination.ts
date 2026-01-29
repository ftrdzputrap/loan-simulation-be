import { HttpContext } from '@adonisjs/core/http'

export function getPagination(request: HttpContext['request']) {
  const page = Math.max(1, Number(request.input('page', 1)))
  const limit = Math.min(100, Math.max(1, Number(request.input('limit', 10))))

  return { page, limit }
}
