import express from "express";
import fs from "node:fs/promises"
import path from "node:path";
import cors from "cors"

import {config} from "dotenv";

config();

const app = express();

app.use(express.json());
//app.use(express.static('public'));

app.use(cors());

const apiUrl = " api/command";

app.get(`${apiUrl}/ls`, async(req, res) => {
    try {
        const dir = req.query.path || "./";
        const itens = await fs.readdir(dir, { withFileTypes: true});
        const result = itens.map(item => ({
            name: item.name,
            type: item.isDirectory() ? 'Diretório': 'Arquivo'
        }));

        res.status(200).json(result);
    } catch (err) {
        console.error("Erro ao tentar usar o comando ls");
        throw new Error({
            message: "Erro ao tentar listar com ls" ,
            Error:err, 
        });
    }
});

app.get(`${apiUrl}/mkdir`, async (req, res) => {
    try {
        await fs.mkdir(req.body.path, { recursive: true} );
        res.status(201).json({ message: "Diretório criado com sucesso!"})
    } catch (err) {
        console.error("Não foi possível criar o diretório com o comando mkdir");
        throw new Error({ 
            message: "Falha ao tentar criar o diretório",
            Error: err, 
        });
    }
});

// o mesmo para o mv
app.get(`${apiUrl}/chmod`, async (req, res) => {
    try {
        await fs.chmod(req.body.path, parseInt(req.body.mode, 8));
        res.status(200).json({message: "Permissão aplicada"})
    } catch (err) {
        console.error("Não foi possivel aplicar permisão com chmod");
        throw new Error({
            message: "Falha ao tentra aplicar permissão", 
            Error: err
        })
    }
});

app.listen(3200, ()=>{
    console.log("Aplicação rodando em https://localhos:3200")
})

