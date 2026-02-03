class VendingMachine {
    constructor() {
        this.selectedProduct = null
        this.userBalance = 0
        this.money = [500, 200, 100, 50, 20, 10, 5, 2, 1]
        this.product = [
            {
                id: 1,
                item: "Water",
                price: 30

            }
        ]

    }
    restock(product) {
        const isOccupied = this.product.find((item) => item.id === product.id)
        console.log(isOccupied)
        if (isOccupied) {
            return {
                ok: false,
                msg: "Given slot is allreat occupied"
            }
        }
        this.product.push(product)
        return {
            ok: true,
            msg: `Product added to slot ${product.id}`
        }
    }

    userSelectProduct(id) {
        const product = this.product.find((item) => item.id === id)

        if (!product) {
            return {
                ok: false,
                msg: "This Product is not Availble"
            }
        }

        this.selectedProduct = product
        return {
            ok: true,
            msg: "Please insert the money!..."
        }
    }

    userInsertMoney(money) {
        if (money <= 0) {
            return {
                ok: false,
                msg: `unKnown Bill`
            }
        }
        this.userBalance += money

        if (this.selectedProduct.price > this.userBalance) {
            const dueAmount = this.selectedProduct.price - this.userBalance
            return {
                ok: true,
                msg: `please add ${dueAmount} amount more..`
            }
        }
        return this.despance(this.selectedProduct)
    }

    despance(product) {
        // : Todo
        this.product = this.product.filter((item) => item.id !== product.id)

        const changeDue = this.retunnChange()

        this.userBalance = 0;
        this.selectedProduct = null

        return {
            ok: true,
            msg: `please Collect  ${changeDue.join(",")} is due`
        }
    }
    retunnChange() {
        const returnMoney = []
        let remainingBal = this.userBalance - this.selectedProduct.price

        for (let noteAndCoin of this.money) {

            while (remainingBal >= noteAndCoin) {
                returnMoney.push(noteAndCoin)
                remainingBal -= noteAndCoin
            }
        }
        return returnMoney
    }
}

const vm = new VendingMachine()
vm.restock({
    id: 3,
    item: "Fizz",
    price: 50
})
vm.userSelectProduct(2)

const msg1 = vm.userInsertMoney(500)
// const msg5 = vm.userInsertMoney(10)

// console.log(msg1)
// console.log("Entire Object ", vm)