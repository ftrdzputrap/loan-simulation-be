import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'

import User from '#models/user'
import Tenor from '#models/tenor'
import TransactionLoan from '#models/transaction_loan'
import LoanBilling from './loan_billing.js'
import { ModelPaginatorContract } from '@adonisjs/lucid/types/model'

export default class Loan extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare tenorId: number

  @column()
  declare tenorMonth: number

  @column()
  declare amount: number

  @column()
  declare salaryPerMonth: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Tenor)
  declare tenor: BelongsTo<typeof Tenor>

  @hasMany(() => TransactionLoan)
  declare transactions: HasMany<typeof TransactionLoan>

  @hasMany(() => LoanBilling)
  declare loanBillings: HasMany<typeof LoanBilling>

  static async paginateList(
    page: number = 1,
    limit: number = 10,
    _search?: string
  ): Promise<ModelPaginatorContract<Loan>> {
    return this.query().preload('user').preload('tenor').paginate(page, limit)
  }

  static async detailWithUserTenor(id: string): Promise<Loan | null> {
    return this.query().where('id', id).preload('user').preload('tenor').first()
  }
}
