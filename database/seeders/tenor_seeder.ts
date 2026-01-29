import Tenor from '#models/tenor'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    await Tenor.createMany([
      {
        month: 6,
      },
      {
        month: 12,
      },
      {
        month: 18,
      },
      {
        month: 24,
      },
      {
        month: 30,
      },
    ])
  }
}
