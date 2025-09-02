const express = require('express');
const app = express();
const PORT = 8081;
const fs = require('fs');



app.get("/usuarios", (req, res) => {
  try {

    
    const { nome } = req.query; 

    const usuariosData =  fs.readFileSync( './usuarios.json', 'utf-8');
    let usuarios = JSON.parse(usuariosData);

    
    if (nome) {
      usuarios = usuarios.filter(usuario => 
        usuario.nome.toLowerCase().includes(nome.toLowerCase())
      );
    }

    res.status(200).json(usuarios);

  } catch (error) {

    console.error('Erro ao ler ou processar o arquivo de usuários:', error);

    res.status(500).json({ message: 'Erro interno do servidor.' });

  }
});


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});