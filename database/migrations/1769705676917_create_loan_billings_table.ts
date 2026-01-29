import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'loan_billings'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('loan_id').unsigned().references('loans.id').onDelete('CASCADE')

      table.integer('month_number').notNullable()
      table.decimal('amount_due', 15, 2).notNullable()
      table.decimal('amount_paid', 15, 2).defaultTo(0)

      table.enum('status', ['LUNAS', 'BELUM_LUNAS']).defaultTo('BELUM_LUNAS')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
