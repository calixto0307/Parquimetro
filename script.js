class Parquimetro{
    constructor(duracao, dinheiro){
        this.duracao = duracao;
        this.dinheiro = dinheiro;
        
       
    }
     
    

    verificaValor(){
        if(this.duracao == 1.00 && this.dinheiro == 1.00){
            document.getElementById("descricao").textContent = "Valor recebido! você pode usar o estacionamento por 30 min"
           
        }
         else if(this.dinheiro > this.duracao){
               const valorFaltante = (this.dinheiro - this.duracao);
                document.getElementById("descricao").textContent = `Valor recebido! você pode usar o estacionamento por 30 min. | 
                Troco R$ ${valorFaltante} reais`
                return;
            }
        if(this.duracao == 1.75 && this.dinheiro == 1.5){
            document.getElementById("descricao").textContent = "Valor recebido! você pode usar o estacionamento por 60 min"
                        
        }
        else if(this.dinheiro > this.duracao){
                const valorFaltante = (this.dinheiro - this.duracao);
                document.getElementById("descricao").textContent = `Valor recebido! você pode usar o estacionamento por 60 min. | 
                Troco R$ ${valorFaltante} reais`
                return;
            }
        if(this.duracao == 3.00 && this.dinheiro == 3.00){
            document.getElementById("descricao").textContent = "Valor recebido! você pode usar o estacionamento por 120 min"     
        }
         else if(this.dinheiro > this.duracao){
                const valorFaltante = (this.dinheiro - this.duracao);
                document.getElementById("descricao").textContent = `Valor recebido! você pode usar o estacionamento por 120 min. |
                Troco R$ ${valorFaltante} reais`
                return;
            }
        else if(this.dinheiro < this.duracao){
            document.getElementById("descricao").textContent = "Valor insuficente"
            return


        }
    }

 
}
function pagar() {
    const dinheiroEntrada = document.getElementById("Dinheiro").value;
    const valorInserido = parseFloat(dinheiroEntrada.replace(",", "."));
    const minutos = parseFloat(document.getElementById("Duracao").value);

    const parquimetro = new Parquimetro(minutos, valorInserido);
    parquimetro.verificaValor();
}

/*const parquimetro = new Parquimetro(minutos,valorInserido);
const minutos = document.getElementById("Duracao").value;
const Dinheiro = document.getElementById("Dinheiro").value;
const valorInserido = parseFloat(Dinheiro.replace(",", "."));*/

