/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

router.get('/users', '#controllers/users_controller.index')
router.get('/users/:id', '#controllers/users_controller.show')

router.get('/tenors', '#controllers/tenors_controller.index')
router.get('/tenors/:id', '#controllers/tenors_controller.show')
router.post('/tenors', '#controllers/tenors_controller.store')
router.put('/tenors/:id', '#controllers/tenors_controller.update')
router.delete('/tenors/:id', '#controllers/tenors_controller.destroy')

router.get('/loans', '#controllers/transaction_loans_controller.index')
router.post('/loans', '#controllers/loans_controller.store')
router.get('/loans/:id', '#controllers/loan_billings_controller.show')
router.put('/loans/:id', '#controllers/loan_billings_controller.pay')

router.get('/', async () => {
  return {
    hello: 'world',
  }
})
