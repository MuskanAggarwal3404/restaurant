import {
  getAllMenuItems,
  createMenuItem,
  editMenuItem,
  removeMenuItem,
} from "../services/appwriteService.js";


export const getMenuItems = async (req, res) => {
  try {
    // const user = req.user;
    // console.log(req.user)
    // if (user.email !== process.env.ADMIN_EMAIL) {
    //   return res.status(400).json({ error: "User not authorized" });
    // }

    const result = await getAllMenuItems();
    res.status(201).json(result);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
};

export const addMenuItem = async (req, res) => {
  try {
    // const user = req.user;
    // console.log(req.user)
    // if (user.email !== process.env.ADMIN_EMAIL) {
    //   return res.status(400).json({ error: "User not authorized" });
    // }
    const item = req.body;
    // console.log(item)
    const result = await createMenuItem(item);
    res.status(201).json(result);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateMenuItem = async (req, res) => {
  try {
    // const user = req.user;
    // console.log(req.user)
    // if (user.email !== process.env.ADMIN_EMAIL) {
    //   return res.status(400).json({ error: "User not authorized" });
    // }
    const item = req.body;
    const id = req.params.id;
    // console.log(item,id)
    const result = await editMenuItem(id, item);
    console.log(result)
    res.status(200).json(result);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteMenuItem = async (req, res) => {
  try {
    // const user = req.user;
    // console.log(req.user)
    // if (user.email !== process.env.ADMIN_EMAIL) {
    //   return res.status(400).json({ error: "User not authorized" });
    // }
    const id = req.params.id;
    const result = await removeMenuItem(id);
    res.status(201).json({ message: "Deleted successfully" });
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
};
