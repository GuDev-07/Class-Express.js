const express = require('express');
const UserModel = require('../src/database/models/user.model');

const app = express();

app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', 'src/views');

//Middleware
app.use((req, res, next) => {
    console.log(`Request Type: ${req.method}`);
    console.log(`Content Type: ${req.headers["content-type"]}`);
    console.log(`Date: ${new Date()}`);

    next();
});

app.get('/views/users', async (req, res) => {
    const user = await UserModel.find({})
    res.render('index', {user});
})

//ENDPOINT QUE PEGA TODOS OS USERS
app.get('/users', async (req, res) => {
    try{
        const user = await UserModel.find({});
        res.status(200).json(user);
    }
    catch (error){
        return res.status(500).send(error.message);
    }
}); 

//ENDPOINT QUE PEGA APENAS UM USER (POR ID)
app.get('/users/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const user = await UserModel.findById(id);

        if (!user){
            return res.status(404).json({
                alert: "This user does not exist or has been disconnected."
            });
        }
        res.status(200).json({
            congratulations: "User survey was successful",
            user: user
        });

    } catch(error){
        return res.status(500).send(error.message)
    }
});

//ENDPOINT QUE CRIA USERS
app.post('/users', async (req, res) => {
    try{
        const user = await UserModel.create(req.body);
        res.status(201).json(user);
    } catch (error){
        res.status(500).send(error.message);
    }
});

//ENDPOINT QUE ATUALIZA UM USER POR ID
app.patch('/users/:id', async (req, res) => {
    try{
        const id = req.params.id
        const user = await UserModel.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(user);
    }
    catch(error){
        res.status(500).send(error.message)
    }
})

//ENDPOINT QUE DELETA UM USER POR ID?
app.delete('/users/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const user = await UserModel.findByIdAndDelete(id);

        if (!user){
            return res.status(404).json({
                alert: "You cannot delete a user that has already been deleted or does not exist."
            });
        }

        res.status(200).json({
            congratulations: `User ${user.firstName} was successfully deleted`
        })
    }
    catch(error){
        res.status(500).send(error.message)
    }
})

const port = 8080;

app.listen(port, () => { console.log(`Servidor rodando com express na porta ${port}!`); });


//USER: admin
//SENHA MONGODB: mongodb123