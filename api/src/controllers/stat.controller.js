import prismaClient from "../lib/db.js";

export const getStats = async (req, res) => {
  try {

    const uniqueArtistCount = await prismaClient.song.findMany({
      select: {
        artist: true,
      },
      distinct: ["artist"],
    })

    const [totalSongs, totalAlbums, totalUsers, totalUniqueArtists] = await Promise.all([
      prismaClient.song.count(),
      prismaClient.album.count(),
      prismaClient.user.count(),

      uniqueArtistCount.length
    ])

    res.status(200).json({
      totalSongs,
      totalAlbums,
      totalUsers,
      totalArtists: totalUniqueArtists || 0,
    })
  } catch (error) {
    next(error);
  }
}

