import { UserModel } from "../../DB/models/user.model.js";

// export const getUsers = async (req, res, next) => {
//   const users = await UserModel.findAll();
//   res.status(200).json({ message: "done" }, users);
// };

export const UserSignup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await UserModel.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists." });
    }

    const user = UserModel.build({ name, email, password, role });
    await user.save(); // validation applied

    return res.status(201).json({ message: "User added successfully." });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

export const UserCreateOrUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;

    await UserModel.upsert(
      { id, ...req.body },
      { validate: false } //skip validation
    );

    return res.json({
      message: "User created or updated successfully",
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const GetUserByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;

    const user = await UserModel.findOne({ where: { email } });

    if (!user) {
      return res.json({ message: "no user found" });
    }

    return res.json({ user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const GetUserByPK = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await UserModel.findByPk(id, {
      attributes: { exclude: ["role"] },
    });

    if (!user) {
      return res.json({ message: "no user found" });
    }

    return res.json(user);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
