let bankAccount = {
  balance: 1000,
  deposit(amount) { this.balance += amount; },
  withdraw(amount) { this.balance -= amount; }
};
bankAccount.deposit(500);
bankAccount.withdraw(200);
console.log(bankAccount.balance);
