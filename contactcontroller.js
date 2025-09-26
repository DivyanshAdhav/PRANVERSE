const usermodal = require('./contactmodel')

const adduser = async(req, res) => {
    const {name, email, subject, message} = req.body
    try {
        const data = new usermodal({
            name, email, subject, message
        })
        await data.save()
        res.send({message: 'Conatct added successfully'})
    }
    catch (err) {
        res.status(400).send({error: err.message})
    }
}

const getuser = async(req, res) => {
    try{
        const data = await usermodal.find()
        res.status(200).send({data})
    }
    catch(err) {
        res.status(400).send({error: err.message})
    }
}

const deleteuser = async (req,res) => {
    try
    {
        const data = await usermodal.deleteOne({_id: req.params._id});

        if(data.deletedCount > 0) {
            res.status(200).send({message: "user Deleted"})
        }
        else
        {
            res.status(404).send({message:"user not found or not deleted"})
        }
    }
    catch (error)
    {
        res.status(400).send({error:error.message});
    }
}

module.exports = {adduser, getuser, deleteuser}