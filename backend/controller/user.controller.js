import User from "../models/user.Model.js";
// create a user
export const create = async (req, res) => {
    try {
        const newUser = new User(req.body);
        const { email } = newUser;

        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).json({ errorMessage: error.message })
        }
        await newUser.save();

        res.status(201).json({ message: "User is created successfully." });

    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// get the user
export const getAllUsers = async (req, res) => {
    try {
        const userData = await User.find();
        if (!userData || userData.length === 0) {
            return res.status(404).json({ errorMessage: "User data not found. " });
        }
        return res.status(200).json(userData);

    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// get the user by id
export const getUserByID = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ errorMessage: "User data not found" });
        }
        return res.status(200).json(userExist);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });

    }
};

// Put / update the user by id
export const update = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ errorMessage: "User already exist." });
        }
        const updatedData = await User.findByIdAndUpdate(id, req.body, {
            new: true
        })
        if (!updatedData) {
            return res.status(404).json({ message: "User not updated" });
        }
        res.status(201).json({ message: "User is updated successfully." });

    } catch (error) {
        res.status(500).json({ errorMessage: error.message });

    }
};

export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ errorMessage: "User already exist." });
        }
        await User.findByIdAndDelete(id);
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });

    }
}