import prisma from "../services/prisma.js";
import slugify from "slugify";

export const createManhwa = async (req, res) => {
  try {
    const { title, description, genres } = req.body;

    if (!title || !genres || !Array.isArray(genres)) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const slug = slugify(title, { lower: true, strict: true });

    const genreRecords = await Promise.all(
      genres.map((name) =>
        prisma.genre.upsert({
          where: { name },
          update: {},
          create: { name },
        })
      )
    );

    const manhwa = await prisma.manhwa.create({
      data: {
        title,
        slug,
        description,
        uploaderId: req.user.id,
        genres: {
          create: genreRecords.map((genre) => ({
            genre: {
              connect: { id: genre.id },
            },
          })),
        },
      },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        uploader: {
          select: { id: true, username: true },
        },
      },
    });

    res.status(201).json({
      message: "Manhwa uploaded",
      manhwa,
    });
  } catch (err) {
    console.error(err);

    if (err.code === "P2002") {
      return res.status(409).json({ message: "Manhwa already exists" });
    }

    res.status(500).json({ message: "Server error" });
  }
};

export const getManhwas = async (req, res) => {
  try {
    const { genres, search } = req.query; 
    
    let whereConditions = []; 

    if (genres) {
      const genreIds = genres.split(',');
      whereConditions.push({
        genres: {
          some: {
            genre: { id: { in: genreIds } }
          }
        }
      });
    }

    if (search) {
      whereConditions.push({
        OR: [
          { title: { contains: search, mode: 'insensitive' } }, 
          { uploader: { username: { contains: search, mode: 'insensitive' } } } 
        ]
      });
    }

    const manhwas = await prisma.manhwa.findMany({
      where: whereConditions.length > 0 ? { AND: whereConditions } : {},
      include: {
        genres: { include: { genre: true } },
        uploader: { select: { username: true } }, 
        chapters: {
            orderBy: { number: 'desc' },
            take: 1
        }
      },
      orderBy: { updatedAt: 'desc' },
    });

    res.json(manhwas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


export const deleteManhwa = async (req, res) => {
  try {
    const { id } = req.params;

    const manhwa = await prisma.manhwa.findUnique({
      where: { id },
    });

    if (!manhwa) {
      return res.status(404).json({ message: "Manhwa not found" });
    }

    if (req.user.role !== "ADMIN" && req.user.id !== manhwa.uploaderId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await prisma.manhwa.delete({
      where: { id },
    });

    res.json({ message: "Manhwa deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const uploadCover = async (req, res) => {
  try {
    const { id } = req.params; 

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imageUrl = `/uploads/covers/${req.file.filename}`;

    const updatedManhwa = await prisma.manhwa.update({
      where: { id },
      data: { coverImage: imageUrl },
    });

    res.json({
      message: "Cover uploaded successfully",
      coverImage: updatedManhwa.coverImage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};