import Users from "../../MongoDBb/models/Users";

// getUsers
export async function getUsers(req, res, next) {
  try {
    const users = await Users.find({});

    return res.send(users);
  } catch (error) {
    next(error);
  }
}

// getUserById
export async function getUserById(req, res, next) {
  try {
    const user = await Users.findOne({ _id: req.params.id });
    res.send(user);
  } catch (error) {
    next(error);
  }
}

// createUser
export async function createUser(req, res, next) {
  try {
    console.log(req.body);
    const newUser = await Users.create(req.body);
    res.send(newUser);
  } catch (error) {
    next(error);
  }
}

// updateUserById
export async function updateUserById(req, res, next) {
  try {
    const updatedUser = await Users.findOneAndUpdate(
      { _id: req.params.id },
      req.body,
      { new: true },
    );
    res.send(updatedUser);
  } catch (error) {
    next(error);
  }
}

//deleteUserById
export async function deleteUserById(req, res, next) {
  try {
    const deletedUser = await Users.findOneAndDelete({ _id: req.params.id });
    if (!deletedUser) {
      res.status(404).json({ message: "User not found" });
    }

    res.send(deletedUser);
  } catch (error) {
    next(error);
  }
}
