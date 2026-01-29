import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'

export default class extends BaseSeeder {
  async run() {
    await User.createMany([
      {
        fullName: 'Fitra',
        email: 'fitra@harakirimail.com',
        password: await hash.make('password123'),
      },
      {
        fullName: 'Radza',
        email: 'radza@harakirimail.com',
        password: await hash.make('password123'),
      },
      {
        fullName: 'Putra',
        email: 'putra@harakirimail.com',
        password: await hash.make('password123'),
      },
    ])
  }
}
