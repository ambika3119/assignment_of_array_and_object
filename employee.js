let employee = {
  name: "Ajay",
  salary: 50000,
  department: "HR",
  increaseSalary(percent) {
    this.salary += this.salary * (percent / 100);
  }
};
employee.increaseSalary(10);
console.log(employee.salary);