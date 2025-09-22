// ex : // Create a unique symbol (description is just for debugging)
const INTERNAL_ID = Symbol('internalId')

const user = { name: 'Ravi' }

// Use the symbol as a property key
user[INTERNAL_ID] = 42

// Regular keys don’t collide and enumeration skips symbol keys
user.internalId = 'not hidden'

// What do we see?
console.log('all users------->', user)
// console.log('users symbol------->',user([INTERNAL_ID]))
console.log(Object.keys(user))
console.log(user[INTERNAL_ID])


