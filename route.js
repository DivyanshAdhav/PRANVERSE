const express = require('express')

const usercontroller = require('./controller')

const {photoUpload} = require('./fileUpload')

const { getuser } = require('./controller');

const route = express.Router()

route.post('/register',photoUpload,usercontroller.adduser);

route.get('/getuser',usercontroller.getuser);

route.get('/finddata',usercontroller.getdata);

route.put('/updateuser/:_id',photoUpload,usercontroller.updateuser);

route.delete('/deleteuser/:_id',usercontroller.deleteuser)

module.exports = route