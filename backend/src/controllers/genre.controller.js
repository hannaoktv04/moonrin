import prisma from "../services/prisma.js";

export const getAllGenres = async (req, res) => {
  try {
    const genres = await prisma.genre.findMany({
      orderBy: { name: 'asc' } 
    });
    res.json(genres);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};