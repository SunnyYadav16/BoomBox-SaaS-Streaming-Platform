import prismaClient from "../lib/db.js";

export const getAllSongs = async (req, res, next) => {

  try {
    const songs = await prismaClient.song.findMany({
      select: {
        id: true,
        title: true,
        artist: true,
        imageUrl: true,
        audioUrl: true,
        videoId: true,
        duration: parseInt(req.query.duration, 10),
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      }
    })

    res.status(200).json(songs)
  } catch (error) {
    next(error);
  }
}

export const getFeaturedSongs = async (req, res, next) => {
  try {

    // const songs = await prismaClient.song.findMany({})

    const randomSongs = await prismaClient.$queryRaw`
      SELECT id, title, artist, "imageUrl", "audioUrl", "videoId"
      FROM "Song"
      ORDER BY RANDOM()
      LIMIT 6
    `;

    res.status(200).json(randomSongs)
  } catch (error) {
    next(error);
  }
}

export const getTrendingSongs = async (req, res, next) => {
  try {

    // const songs = await prismaClient.song.findMany({})

    const randomSongs = await prismaClient.$queryRaw`
      SELECT id, title, artist, "imageUrl", "audioUrl", "videoId"
      FROM "Song"
      ORDER BY RANDOM()
      LIMIT 10
    `;

    res.status(200).json(randomSongs)
  } catch (error) {
    next(error);
  }
}

export const getMadeForYouSongs = async (req, res, next) => {
  try {

    // const songs = await prismaClient.song.findMany({})

    const randomSongs = await prismaClient.$queryRaw`
      SELECT id, title, artist, "imageUrl", "audioUrl", "videoId"
      FROM "Song"
      ORDER BY RANDOM()
      LIMIT 5
    `;

    res.status(200).json(randomSongs)
  } catch (error) {
    next(error);
  }
}