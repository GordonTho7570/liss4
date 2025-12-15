function safeParse(jsonStr) {
  try {
    const data = JSON.parse(jsonStr)
    return { ok: true, data }
  } catch (error) {
    return { ok: false, error: error.message }
  }
}

console.log(safeParse('{"name":"Beka"}'))
console.log(safeParse('{bad json}'))

Promise.resolve(2)
  .then(num => num * 3)
  .then(num => {
    throw new Error("сломалось")
    return num + 10
  })
  .then(result => {
    console.log("Итог:", result)
  })
  .catch(error => {
    console.log("Ошибка:", error.message)
  })
  .finally(() => {
    console.log("Код завершил работу")
  })

async function makeDinner(hasIngredients) {
  if (!hasIngredients) {
    throw new Error("Нет ингредиентов для ужина")
  }
  console.log("Ужин готов 🍕")
}

async function processOrder(orderJson) {
  const parsed = safeParse(orderJson)
  if (!parsed.ok) {
    console.log("Ошибка JSON:", parsed.error)
    return
  }
  const { hasIngredients } = parsed.data
  try {
    await makeDinner(hasIngredients)
  } catch (error) {
    console.log("Ошибка заказа:", error.message)
  }
}

processOrder('{"hasIngredients": true}')
processOrder('{bad json}')
processOrder('{"hasIngredients": false}')

const acceptOrder = order =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.name) reject("Нет имени клиента")
      else resolve({ ...order, accepted: true })
    }, 1000)
  })

const cookOrder = order =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (order.hasIngredients === false) reject("Нет ингредиентов")
      else resolve({ ...order, cooked: true })
    }, 2000)
  })

const deliverOrder = order =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.address) reject("Нет адреса доставки")
      else resolve({ ...order, delivered: true })
    }, 1500)
  })

const order = {
  name: "Beka",
  hasIngredients: true,
  address: "Bishkek"
}

acceptOrder(order)
  .then(cookOrder)
  .then(deliverOrder)
  .then(result => {
    console.log("Заказ выполнен:", result)
  })
  .catch(error => {
    console.log("Ошибка:", error)
  })