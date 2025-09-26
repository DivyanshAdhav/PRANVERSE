const usermodal = require('./model')

const adduser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const data = new usermodal({
      name,
      email,
      password,
    });
    await data.save();
    res.send({ message: "user added successfully" });
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
};

const getuser = async(req, res) => {
    try{
        const data = await usermodal.find()
        res.status(200).send({data})
    }
    catch(err) {
        res.status(400).send({error: err.message})
    }
}

const getdata = async(req, res) => {
    try{
        const data = await usermodal.findOne()
        res.status(200).send(data)
    }
    catch(err) {
        res.status(400).send({error: err.message})
    }
}


const updateuser = async(req, res) => {
    const {name, email, password} = req.body

    const updateData = {
        name,
        email,
        password
    }
    if(req.file && req.file.filename){
        updateData.image = req.file.filename
    }
    try{
        const data = await usermodal.updateOne(
            {_id: req.params._id},
            {$set: updateData }
        );
        if (data.modifiedCount > 0)
        {
            res.status(200).send({message: "user updated..."})
        }
        else
        {
            res.status(404).send({message:"No Change made or record not found"})
        }
    }
    catch(err){
        console.error(err);
        res.status(400).send({error:err.message})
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

module.exports = {adduser, getuser, getdata, updateuser, deleteuser}