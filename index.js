const express = require('express')
const app = express()
const userModel = require('./models/user')
const postModel = require('./models/post')


app.get('/', function (req, res) {
    res.send('Hello World!')
})

app.get('/create', async function (req, res) {
    const user = await userModel.create({
        username: 'me',
        age: 25,
        email: "aa@gmail.com"
    })
    res.send(user)
})

// Create a post
app.get('/post/create', async function (req, res) {
    let post = await postModel.create({
        postdata: 'This is my first post',
        user: '699acf7e70276dca25049031',
    })
    
    let user = await userModel.findOne({_id: '699acf7e70276dca25049031'})
    user.posts.push(post._id)
    await user.save()
    
    res.send({post, user})
})

app.listen(3000)

