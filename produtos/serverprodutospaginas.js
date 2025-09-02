 
 const express = require('express');
 const app = express();
 const PORT = 8081;
 const fs = require('fs');
 
 



app.get("/produtos/:paginas ", (req, res) => { 

  try { 

    const pagina = parseInt(req.params.pagina);  

    const produtosData = fs.readFile(path.join(__dirname, 'produtos.json'), 'utf8'); 

    const produtos = JSON.parse(produtosData); 

     

    let resultado; 

    const itensPagina = 10; 

 
 

    if (pagina === 1) { 

      resultado = produtos.slice(0, itensPagina);  

    } else if (pagina === 2) { 

      resultado = produtos.slice( itensPagina,  itensPagina * 2);  

    } else if (pagina === 3) { 

      resultado = produtos.slice( itensPagina * 2,  itensPagina * 3);  

    } else { 

       

      return res.status(404).json({ message: 'Página não encontrada' }); 

    } 

 
 

    res.status(200).json(resultado); 

 
 

  } catch (error) { 

    console.error('Erro ao ler ou processar o arquivo de produtos:', error); 

    res.status(500).json({ message: 'Erro interno do servidor.' }); 

  } 

}); 

 
 
 

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});