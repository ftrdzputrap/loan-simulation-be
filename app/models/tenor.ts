import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Loan from '#models/loan'
import { ModelPaginatorContract } from '@adonisjs/lucid/types/model'

export default class Tenor extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare month: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => Loan)
  declare loans: HasMany<typeof Loan>

  static async paginateList(
    page: number = 1,
    limit: number = 10,
    _search?: string
  ): Promise<ModelPaginatorContract<Tenor>> {
    return this.query().paginate(page, limit)
  }
}
