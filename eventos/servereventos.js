
const express = require('express');
const app = express();
const PORT = 8081;
const fs = require('fs');


 

app.get("/eventos", (req, res) => { 

  try { 

    const {data} = req.query;  

 
 

    const eventosData = fs.readFile(path.join(__dirname, 'eventos.json'), 'utf8'); 

    let eventos = JSON.parse(eventosData); 

 
 

    if (data) { 

      eventos = eventos.filter(evento => evento.data === data); 

    } 

 
 

    res.status(200).json(eventos); 

  } catch (error) { 

    console.error('Erro ao ler ou processar o arquivo de eventos:', error); 

    res.status(500).json({ message: 'Erro interno do servidor.' }); 

  } 

});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});