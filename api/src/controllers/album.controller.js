import prismaClient from "../lib/db.js";

export const getAllAlbums = async (req, res, next) => {
  try {
    const albums = await prismaClient.album.findMany({
      select: {
        id: true,
        title: true,
        artist: true,
        imageUrl: true,
        releaseYear: true,
        songs: true
      }
    })

    res.status(200).json(albums)
  } catch (error) {
    next(error);
  }

}

export const getAlbumById = async (req, res, next) => {
  try {
    const {albumId} = req.params;

    const album = await prismaClient.album.findUnique({
      where: {
        id: albumId
      },
      select: {
        id: true,
        title: true,
        artist: true,
        imageUrl: true,
        releaseYear: true,
        songs: true,
      }
    })

    if (!album) {
      return res.status(404).json({"message": "No such album found!"})
    }

    res.status(200).json(album)
  } catch (error) {
    next(error);
  }
}