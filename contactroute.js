const express = require('express')

const usercontroller = require('./contactcontroller')

const route = express.Router()

route.post('/contact',usercontroller.adduser);

route.get('/findconatact',usercontroller.getuser);

route.delete('/deleteconatact/:_id',usercontroller.deleteuser)

module.exports = route