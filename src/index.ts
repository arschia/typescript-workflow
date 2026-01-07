export const concatNames = (firstName: string, lastName?: string) => {
    if(!lastName) {
        return firstName
    }
    return `${firstName} ${lastName}`
}

const result = concatNames("arshia" , "Eskandarian")
export type test = Expect<Equal<typeof result , string>>

const result2 = concatNames("arshia")
export type test2 = Expect<Equal<typeof result2 , string>>

console.log(result,result2)


