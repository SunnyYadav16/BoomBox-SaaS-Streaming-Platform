import prismaClient from "../lib/db.js";
import {uploadToCloud} from "./admin.controller.js";

export const getAllUsers = async (req, res, next) => {
  try {

    const currentUserId = req.userId
    const users = await prismaClient.user.findMany({
      where: {
        NOT: {
          id: currentUserId
        }
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        imageUrl: true
      },
    })

    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export const getUserProfileData = async (req, res, next) => {
  try {

    const currentUserId = req.userId
    const user = await prismaClient.user.findFirst({
      where: {
        id: currentUserId
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        imageUrl: true
      },
    })

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const updateUserData = async (req, res, next) => {
  try {

    const {firstName, lastName, imageUrl} = req.body;
    const currentUserId = req.userId

    const user = await prismaClient.user.update({
      where: {
        id: currentUserId
      },
      data: {
        firstName: firstName,
        lastName: lastName,
        imageUrl: imageUrl
      }
    })

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const deleteUserAccount = async (req, res, next) => {
  try {
    const userId = req.userId;

    await prismaClient.message.deleteMany({
      where: {
        OR: [
          {senderId: userId},
          {receiverId: userId}
        ]
      }
    });

    await prismaClient.user.delete({
      where: {id: userId}
    });

    res.status(200).json(
        {message: "User and associated messages deleted successfully."});
  } catch (error) {
    console.error("Error deleting user and messages:", error);
    next(error);
  }
};

export const uploadProfileImage = async (req, res, next) => {
  try {
    const imageFile = req.files?.file;

    if (!imageFile) {
      return res.status(400).json({ error: "No image file uploaded." });
    }

    const imageURL = await uploadToCloud(imageFile); // your cloud uploader logic

    res.status(200).json({ url: imageURL });
  } catch (error) {
    console.error("Upload failed:", error);
    next(error);
  }
};


export const getMessages = async (req, res, next) => {
  try {
    const myId = req.userId
    const {userId} = req.params

    const messages = await prismaClient.message.findMany({
      where: {
        OR: [
          {senderId: userId, receiverId: myId},
          {senderId: myId, receiverId: userId},
        ],
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    res.status(200).json(messages);
  } catch (error) {
    next(error)
  }
};