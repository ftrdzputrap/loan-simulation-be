import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'transaction_loans'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('loan_id').unsigned().references('loans.id').onDelete('CASCADE')
      table.enum('status', ['approved', 'rejected']).notNullable()
      table.decimal('instalment_amount', 15, 2).notNullable()

      table.timestamps(true)
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
