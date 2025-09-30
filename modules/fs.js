const fs = require('fs');
const path = require('path');

// Criando uma pasta
fs.mkdir(path.join(__dirname, '/teste'), { recursive: true }, (error) => {
    if (error) {
        return console.log('Erro ao criar a pasta: ', error);
    }

    console.log('Pasta criada com sucesso!');

    // Criando um arquivo na pasta e escrevendo nele
    fs.writeFile(
        path.join(__dirname, '/teste', 'teste.txt'),
        "hello node",
        (error) => {
            if (error) {
                return console.log('Erro ao criar o arquivo: ', error);
            }

            console.log('Arquivo criado com sucesso!');

            //Adicionando mais conteúdo ao arquivo
            fs.appendFile(path.join(__dirname, '/teste', 'teste.txt'), '\nOlá mundo!', (error) => {
                if (error) {
                    return console.log('Erro ao adicionar conteúdo ao arquivo: ', error);
                }

                console.log('Conteúdo adicionado com sucesso!');

                //Lendo o arquivo
                fs.readFile(path.join(__dirname, '/teste', 'teste.txt'), 'utf-8', (error, data) => {
                    if (error){
                        return console.log('Erro ao ler o arquivo: ', error);
                    }

                    console.log(data);
                });
            });
        }
    );

});