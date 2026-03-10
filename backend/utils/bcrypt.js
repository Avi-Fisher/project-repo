import bcrypt from "bcryptjs"

export async function createHash(password) {
    const hashedPassword = await bcrypt.hash(password, 10)
    return hashedPassword
}

export async function cehckHash(userPassword, dbPassword) {
    const isMatch = await bcrypt.compare(userPassword, dbPassword)
    return isMatch
}



