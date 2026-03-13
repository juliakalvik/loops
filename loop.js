let tall = 8
let streng = "Hei"

console.log(tall+tall+tall)
console.log(tall+tall+streng)

let liste = ["Hei", "og", "velkommen", "til"]
liste.push("Jorunnheimen")
liste.pop()
console.log(liste);

let personer = [{
    navn: "Garad",
    alder: 16,
    yndlingsfarge: ["blå", "lilla"],
    favorittmat: "pizza"
},
{
    navn: "Rahlvin",
    alder: 19,
    yndlingsfarge: "",
    favorittmat: "spaghetti"
},
{
    navn: "Julian",
    alder: 23,
    yndlingsfarge: ["rød", "lilla"],
    favorittmat: "pasta"
}]



let navn = ""

for (i in personer) {
    navn += personer[i].navn + " "
}
console.log(navn) 

let alder = 0

for (i in personer) {
    alder += personer[i].alder
}

console.log(alder)
