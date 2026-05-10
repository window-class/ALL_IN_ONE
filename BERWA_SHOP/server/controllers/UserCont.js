import User from "../models/User.js";

export const getUserById =async (req, res) => {
    try {
        const {id} = req.params;
        const foundUser = await User.findById(id);
        if(!foundUser){
            return res.status(404).json({msg: "User not found"});
        }
        res.status(200).json(foundUser);
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}