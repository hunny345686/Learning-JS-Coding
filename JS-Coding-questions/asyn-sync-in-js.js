function checkInventory(cb) {
    setTimeout(() => {
        console.log("Inventory insedI Timeout")
        cb()
    }, 3000)
}

function createOrder(cb) {
    setTimeout(() => {
        console.log("createOrder insedI Timeout")
        cb()
    }, 2000)
}

function chargePayment(cb) {
    setTimeout(() => {
        console.log("chargePayment insedI Timeout")
        cb()
    }, 1000)
}

function sendInvoce(cb) {
    setTimeout(() => {
        console.log("sendInvoce insedI Timeout")
        const data = "Hello Sending the sendInvoce"
        cb(data)
    }, 0)
}
// Call back Hell
// function main() {
// checkInventory(() => {
//     createOrder(() => {
//         chargePayment(() => {
//             sendInvoce((data) => {
//                 console.log(data)
//                 console.log("WORK DONE !    ")
//             })
//         })
//     })
// })
// }

// main()



// Inroduce the PROMISSES OVER CALL BACKS


function checkInventoryPromise() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Inventory insedI Timeout")

            resolve("checkInventoryPromise DONE::")
        }, 3000)
    })
    return promise
}

function createOrder() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("createOrder insedI Timeout")
            reject("SOmeting went wrong")
        }, 2000)
    })

    return promise
}


// function chargePaymentPromise() {
//     return new Promise((res, rej) => {
//         setTimeout(() => {
//             console.log("chargePayment insedI Timeout")
//             res()
//         }, 1000)
//     })

// }

// function sendInvocePromise() {
//     return new Promise((res, rej) => {
//         setTimeout(() => {
//             console.log("sendInvoce insedI Timeout")
//             res()
//         }, 0)
//     })

// }
// function mainPromiss() {
//     checkInventoryPromise()
//         .then(createOrder)
//         .then(chargePaymentPromise)
//         .then(sendInvocePromise).catch(
//             (err) => {
//                 console.log(err)
//             }
//         )
// }

// mainmainPromiss()

//  Asyc Await Use OVER PROMISSE
function checkInventoryAsynAwait() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Inventory insedI Timeout")
            const data = "checkInventoryAsynAwait---Data !!"
            resolve(data)
        }, 3000)
    })
    return promise
}

function createOrderAsynAwait() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("createOrder insedI Timeout")
            resolve()
            // reject("SOmeting went wrong")
        }, 2000)
    })

    return promise
}


function chargePaymentAsynAwait() {
    return new Promise((res, rej) => {
        setTimeout(() => {
            console.log("chargePayment insedI Timeout")
            res()
        }, 1000)
    })

}

function sendInvoceAsynAwait() {
    return new Promise((res, rej) => {
        setTimeout(() => {
            console.log("sendInvoce insedI Timeout")
            res()
        }, 0)
    })

}
async function mainAsynAwait() {
    try {
        setTimeout(() => {
            console.log("Next Data")

        }, 4000);
        const data = await checkInventoryAsynAwait()
        console.log("Hello", data)
        await createOrderAsynAwait()
        await chargePaymentAsynAwait()
        await sendInvoceAsynAwait()
    } catch (error) {
        console.log(error)
    }

}

mainAsynAwait()




