class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    
    const animais = {
      Rex: { tipo: "cão", brinquedos:["RATO", "BOLA"] },
      Mimi: {tipo:"gato", brinquedos:["BOLA", "LASER"]},
      Fofo: {tipo:"gato", brinquedos:["BOLA", "RATO", "LASER"]},
      Zero: {tipo:"gato", brinquedos:["RATO", "BOLA"]},
      Bola: {tipo:"cão", brinquedos:["CAIXA", "NOVELO"]},
      Bebe: {tipo:"cão", brinquedos:["LASER", "RATO", "BOLA"]},
      Loco: {tipo:"jabuti", brinquedos:["SKATE", "RATO"]}
    }

    //verificando se o valor de entrada é texto
   if ( typeof brinquedosPessoa1 !== "string" || 
        typeof brinquedosPessoa2 !== "string" || 
        typeof ordemAnimais !== "string") {
      return { erro: "Valor inválido! Apenas texto!" };
    }
    
    //Separando por virgula
    const pessoa1 = brinquedosPessoa1.split(',');
    const pessoa2 = brinquedosPessoa2.split(',');
    const ordem = ordemAnimais.split(','); 

    // Verificando duplicidade brinquedos
    if (new Set(pessoa1).size !== pessoa1.length || new Set(pessoa2).size !== pessoa2.length) {
      return { erro: "Brinquedo duplicado" };
    }

    //verificando se o brinquedo existe PESSOA 1
    for (const brinquedo of pessoa1) {
      let existe = false;

        for (const nomeAnimal in animais) {
          if (animais[nomeAnimal].brinquedos.includes(brinquedo)) {
            existe = true;
            break;
          }
        }

      if (!existe) {
        return { erro: "Brinquedo inválido!"};
      }
    }

    //verificando se o brinquedo existe PESSOA 2
    for (const brinquedo of pessoa2) {
      let existe = false;

        for (const nomeAnimal in animais) {
          if (animais[nomeAnimal].brinquedos.includes(brinquedo)) {
            existe = true;
            break;
          }
        }

      if (!existe) {
        return { erro: "Brinquedo inválido!" };
      }
    }

    // verificando se existe e animais duplicados
    const animaisVistos = {};
    for (const nomeAnimal of ordem) {
      if (!animais.hasOwnProperty(nomeAnimal) || animaisVistos[nomeAnimal]) {
        return { erro: "Animal inválido!" };
      }
      animaisVistos[nomeAnimal] = true;
    }

  return { mensagem: "Tudo ok!!" };
}

// Comparando os valores --- (ainda não funciona!)
adotarAnimais(pessoaBrinquedos, animal) {
  const brinquedosDoAnimal = animais[animal].brinquedos;
  const listadaPessoa = pessoaBrinquedos.split(',');
      
  for (let i = 0; i < brinquedosDoAnimal.length; i++) {
    if (listadaPessoa[i] !== brinquedosDoAnimal[i]) {
        return 'Que pena:( Não pode adotar!'; // não pode adotar
    }
  }
} 

//

}

// Criando objeto
const abrigo = new AbrigoAnimais();

// Testes rápidos


export { AbrigoAnimais as AbrigoAnimais };
