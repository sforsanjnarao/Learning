function Bankaccount(customerNumber, balance=0){
    this.accountNumber=Date.now()
    this.customerNumber=customerNumber
    this.balance=balance
    

    this.deposit=function(amount){
        this.balance+=amount
    }
    this.withdraw=function(amount){
        this.balance-=amount
    }

}


const sanjana=new Bankaccount('sanjana',1000)
const depoist=sanjana.deposit(2000)
console.log(sanjana)
const poonam= new Bankaccount('poonam')
poonam.withdraw(1000 )
console.log(poonam)