class Maca extends objetoJogo {
    constructor(){
        this.imagem = new Image();
        this.imagem.src = "maca.jpg";
        this.tamanho = 20;
        this.x=Math.random()
             *(tela.largura-this.tamanho);
        this.y=Math.random()
               *(tela.altura-this.tamanho)
               +placar.altura;
    }
    desenhar(){
        cCtx.drawImage(this.imagem,this.x,this.y,this.tamanho,this.tamanho)
    }

}