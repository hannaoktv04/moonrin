import prisma from "../services/prisma.js";

export const createChapter = async (req, res) => {
  try {
    const { manhwaId, title, number } = req.body;
    const files = req.files; 

    if (!manhwaId || !number || !files || files.length === 0) {
      return res.status(400).json({ message: "Manhwa ID, Chapter Number, and Images are required" });
    }

    const manhwaExists = await prisma.manhwa.findUnique({ where: { id: manhwaId } });
    if (!manhwaExists) {
      return res.status(404).json({ message: "Manhwa not found" });
    }

    const newChapter = await prisma.chapter.create({
      data: {
        manhwaId,
        number: parseFloat(number), 
        title: title || `Chapter ${number}`,
      },
    });

    const pagesData = files.map((file, index) => ({
      chapterId: newChapter.id,
      imageUrl: `/uploads/pages/${file.filename}`,
      order: index + 1, 
    }));

    await prisma.page.createMany({
      data: pagesData,
    });

    res.status(201).json({
      message: "Chapter and pages created successfully",
      chapter: newChapter,
      totalPages: files.length,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getChapterDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const chapter = await prisma.chapter.findUnique({
      where: { id },
      include: {
        pages: {
          orderBy: {
            order: 'asc' 
          }
        },
        manhwa: {
          select: { title: true, slug: true } 
        }
      }
    });

    if (!chapter) return res.status(404).json({ message: "Chapter not found" });

    res.json(chapter);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};