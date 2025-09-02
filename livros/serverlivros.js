const express = require('express');
const app = express();
const PORT = 8081;
const fs = require('fs');



app.get("/livros", (req, res) => { 

  try { 

    const { titulo, autor, ano } = req.query; 

 
 

    const livrosData = fs.readFile(path.join(__dirname, 'livros.json'), 'utf8'); 

    let livros = JSON.parse(livrosData); 

 
 

    if (titulo) { 

      livros = livros.filter(livro =>  

        livro.titulo.toLowerCase().includes(titulo.toLowerCase()) 

      ); 

    } 

 
 

    if (autor) { 

      livros = livros.filter(livro =>  

        livro.autor.toLowerCase().includes(autor.toLowerCase()) 

      ); 

    } 

 
 

    if (ano) { 

   

      livros = livros.filter(livro => livro.ano >= parseInt(ano)); 

    } 

 
 

    res.status(200).json(livros); 

     

  } catch (error) { 

    console.error('Erro ao ler ou processar o arquivo de livros:', error); 

    res.status(500).json({ message: 'Erro interno do servidor.' }); 

  } 

}); 


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});