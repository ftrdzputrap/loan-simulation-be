import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Loan from '#models/loan'
import { ModelPaginatorContract } from '@adonisjs/lucid/types/model'
import User from './user.js'
import Tenor from './tenor.js'

export default class TransactionLoan extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare loanId: number

  @column()
  declare status: 'approved' | 'rejected'

  @column()
  declare instalmentAmount: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Loan)
  declare loan: BelongsTo<typeof Loan>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Tenor)
  declare tenor: BelongsTo<typeof Tenor>

  static async paginateList(page: number, limit: number) {
    return this.query()
      .preload('loan', (loanQuery) => {
        loanQuery.preload('user')
      })
      .paginate(page, limit)
  }
}
