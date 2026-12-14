export function bindClass(obj, superClass) {
    let current = superClass
    while (current && !(obj instanceof current)) {
        const prototype = current.prototype
        const keys = Object.getOwnPropertyNames(prototype)
        keys.forEach(key => {
            if (key === 'constructor') {
                return
            }
            if (key in obj) {
                throw new Error(`can't overwrite property ${key}`)
            }
            obj[key] = prototype[key]
        })
        current = Object.getPrototypeOf(current)
    }
    return obj
}
