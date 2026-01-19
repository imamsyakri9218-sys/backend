const userService = require("../services/user.service");

const getUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

const updateRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!role) {
    return res.status(400).json({ message: "Role is required" });
  }

  const updatedUser = await userService.updateUserRole(id, role);
  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(updatedUser);
};

module.exports = {
  getUsers,
  updateRole,
};
