document.addEventListener("DOMContentLoaded",() =>{
    const form = document.querySelector("#CriarConta")
    const dadosConta =document.querySelector("#dadosConta")

    document.addEventListener("#submit",e=>{
        e.preventDefault()


        if(document.addEventListener("#tipoConta").value === "0"){
            alert("Selecione um tipo de conta")
            document.querySelector('#tipoConta').focus()
            return
        }
    })
})