import express from 'express';

const PORT = 3000;
const host = 'localhost';

const app = express();
app.use(express.json());

const users = [
    {id: 1, nome: 'Alice', email: 'alice@gmail.com', sexo: 'Feminino', telefone:'12345678'},
    {id: 2, nome: 'Maria', email: 'maria@gmail.com', sexo: 'Feminino', telefone:'87654321'}
];

//rota para recuperar os usuários
app.get('/users', (req, res) => {
    res.status(200).json(users);
})

app.post('/users', (req, res) => {
    const nome = req.body.nome
    const email = req.body.email
    const sexo = req.body.sexo
    const telefone = req.body.telefone

    //const {nome, email, sexo, telefone} = req.body; ex de desconstrução de codigo

    const newUser = { id: users.length + 1, nome: nome, email: email, sexo: sexo, telefone: telefone}
    
    users.push(newUser);
    res.status(201).json({result:"Certo!"});
}),
app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id)
    
    const index = users.findIndex(user => user.id == id);

    users.splice(index,1);
    res.status(201).json({result:"Removido!"});
}),
app.put('/users/:id', (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(u => u.id === id);

    console.log(user);
    //desconstrução de codigo
    const {nome, email, sexo, telefone} = req.body;

    user.nome = nome;
    user.email = email;
    user.sexo = sexo;
    user.telefone = telefone;

    res.status(201).json({result:"Atualizado!"});
})

app.listen(PORT, host, () => {
    console.log("Servidor rodando na porta: " + PORT);
})

