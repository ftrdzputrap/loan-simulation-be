import Loan from '#models/loan'
import TransactionLoan from '#models/transaction_loan'
import Tenor from '#models/tenor'
import LoanBilling from '#models/loan_billing'

export default class LoanApprovalService {
  static async process(loan: Loan) {
    const tenor = await Tenor.findOrFail(loan.tenorId)

    const instalmentAmount = Math.ceil(
      (Number(loan.amount) + Number(loan.amount) * 0.02) / tenor.month
    )

    const salary = Number(loan.salaryPerMonth)

    const status =
      instalmentAmount <= salary * 0.3 && instalmentAmount * 2 < salary ? 'approved' : 'rejected'

    if (status === 'approved') {
      await this.generateBilling(loan, tenor, instalmentAmount)
    }

    await TransactionLoan.create({
      loanId: loan.id,
      instalmentAmount,
      status,
    })

    return {
      instalmentAmount,
      status,
    }
  }

  static async generateBilling(loan: Loan, tenor: Tenor, instalmentAmount: number) {
    const billings = []

    for (let i = 1; i <= tenor.month; i++) {
      billings.push({
        loanId: loan.id,
        monthNumber: i,
        amountDue: instalmentAmount,
        amountPaid: 0,
        status: 'BELUM_LUNAS',
      })
    }

    await LoanBilling.createMany(billings)
  }
}
