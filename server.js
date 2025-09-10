const express = require('express');

const server = express();

const todos = [];

server.use(express.json());

server.get('/todos', (req, res) => {
    res.send(todos);
})

server.get('/todos/:id', (req, res) => {
    const id = req.params.id;
    const todo = todos.find(t => t.id === id);
    if (todo) {
        return res.send(todo);
    }
    res.status(404).send({error: 'Todo not found'});
})

server.post('/todos', (req, res) => {
    const todo = {...req.body, id: Date.now().toString()};
    todos.push(todo);
    res.status(201).send(todo);
})

server.put('/todos/complete/:id', (req, res) => {
    const id = req.params.id;
    const index = todos.findIndex(t => t.id === id);
    if (index !== -1) {
        todos[index] = {...todos[index], completed: !todos[index].completed};
        return res.send(todos[index]);
    }
    res.status(404).send({error: 'Todo not found'});
})

server.put('/todos/text/:id', (req, res) => {

})

/*
[
    {
        "text": "get food 3",
        "completed": false,
        "id": "1757539984348"
    },
    {
        "text": "get food 4",
        "completed": false,
        "id": "1757539987186"
    },
    {
        "text": "get food 5",
        "completed": false,
        "id": "1757539990182"
    }
]
*/

server.listen(8080, () => console.log('Server is running on http://localhost:8080'));