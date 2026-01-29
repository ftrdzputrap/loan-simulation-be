import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Loan from './loan.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import db from '@adonisjs/lucid/services/db'

type UpdatePaymentPayload = {
  loanId: number
  monthNumber: number
  amount: number
}

export default class LoanBilling extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare loanId: number

  @column()
  declare monthNumber: number

  @column()
  declare amountDue: number

  @column()
  declare amountPaid: number

  @column()
  declare status: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Loan)
  declare loan: BelongsTo<typeof Loan>

  static async updatePayment(loanId: number, monthNumber: number, amount: number) {
    if (amount <= 0) {
      throw new Error('Nominal pembayaran tidak valid')
    }

    return await db.transaction(async (trx) => {
      const billing = await LoanBilling.query({ client: trx })
        .where('loan_id', loanId)
        .where('month_number', monthNumber)
        .forUpdate()
        .first()

      if (!billing) {
        throw new Error('Loan billing not found')
      }

      if (billing.status === 'LUNAS') {
        throw new Error('Bulan ini sudah lunas')
      }

      const totalPaid = Number(billing.amountPaid) + Number(amount)

      billing.amountPaid = totalPaid

      if (totalPaid >= Number(billing.amountDue)) {
        billing.amountPaid = billing.amountDue
        billing.status = 'LUNAS'
      } else {
        billing.status = 'BELUM_LUNAS'
      }

      billing.useTransaction(trx)
      await billing.save()

      return billing
    })
  }
}
