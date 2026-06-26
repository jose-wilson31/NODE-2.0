

import express from 'express';
import { PrismaClient } from '@prisma/client';
const app = express();

app.use(express.json());



const prisma = new PrismaClient();

app.get('/usuarios', async (req, res) => {

    const users = await prisma.user.findMany();

    res.status(200).json({message: 'Lista de usuários', users});
});

app.post('/usuarios', async (req, res) => {
    

   await prisma.user.create({
        data:{
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    });

    res.status(201).json({message: 'Usuário criado com sucesso'});
});


app.put('/usuarios/:id', async (req, res) => {

    req.params.id

    const users = await prisma.user.update({
        where: {
            id:req.params.id
        },
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    });

    res.status(202).json({message: 'Usuário atualizado com sucesso'});
});

app.delete('/usuarios/:id', async (req, res) => {

    const users = await prisma.user.delete({
        where: {
            id:req.params.id
        }
    });

    res.status(204).json({message: 'Usuário deletado com sucesso'});
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});