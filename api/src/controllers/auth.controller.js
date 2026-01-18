import prismaClient from "../lib/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const authMe = async (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({error: "Not authenticated"});
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prismaClient.user.findUnique({
      where: {id: decoded.userId},
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        imageUrl: true
      },
    });

    res.status(200).json(user);
  } catch (error) {
    res.clearCookie("token");
    return res.status(401).json({error: "Invalid token"});
  }
}

export const authRegister = async (req, res, next) => {
  try {
    const {firstName, lastName, email, password, imageUrl} = req.body;

    const existingUser = await prismaClient.user.findUnique({where: {email}});
    if (existingUser) {
      return res.status(400).json({error: "User already exists"});
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prismaClient.user.create({
      data: {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: hashedPassword,
        imageUrl: imageUrl
      },
      select: {id: true, email: true},
    });

    const payload = {userId: newUser.id, email: newUser.email};
    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "1d"});
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: 'none',
      secure: true
    });

    res.status(201).json(newUser);

  } catch (error) {
    console.error("Error in registering user", error);
    next(error);
  }
}

export const authLogin = async (req, res) => {
  const {email, password} = req.body;
  const user = await prismaClient.user.findUnique({where: {email}});
  if (!user) {
    return res.status(401).json({error: "Invalid credentials"});
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({error: "Invalid credentials"});
  }

  const payload = {userId: user.id, email: user.email};
  const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "1d"});
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: 'none',
    secure: true
  });

  const userData = {
    id: user.id,
    email: user.email,
  };

  res.status(200).json(userData);
}

export const authLogout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: 'none',
    secure: true,
  });
  res.status(200).json({message: "Logged out"});
}