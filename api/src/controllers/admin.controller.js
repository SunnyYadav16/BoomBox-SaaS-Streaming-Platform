import prismaClient from "../lib/db.js";
import cloudinary from "../lib/cloudinary.js";

// helper function for cloudinary uploads
export const uploadToCloud = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      resource_type: "auto",
    });
    return result.secure_url;
  } catch (error) {
    throw new Error("Error uploading to cloudinary");
  }
};

// helper function for retrieving YouTube video id
const fetchVideoId = async (title, artist) => {
  const searchQuery = encodeURIComponent(`${title} ${artist} official video`);
  const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchQuery}&key=${process.env.YOUTUBE_API_KEY}`
  );
  const data = await response.json();
  return data.items[0]?.id?.videoId; // Extract first result's video ID
};

export const checkAdmin = async (req, res, next) => {
  res.status(200).json({admin: true});
}

export const createSong = async (req, res, next) => {
  try {
    if (!req.files || !req.files.audioFile || !req.files.imageFile) {
      res.status(400).json("Please upload all files!");
    }

    const {title, artist, albumId, duration} = req.body;
    const audioFile = req.files.audioFile
    const imageFile = req.files.imageFile

    const audioURL = await uploadToCloud(audioFile);
    const imageURL = await uploadToCloud(imageFile);
    const videoId = await fetchVideoId(title, artist)

    const song = await prismaClient.song.create({
      data: {
        title: title,
        artist: artist,
        albumId: albumId,
        duration: parseInt(duration, 10),
        imageUrl: imageURL,
        audioUrl: audioURL,
        videoId: videoId
      },
      select: {id: true, title: true},
    })

    if (albumId) {
      await prismaClient.album.update({
        where: {
          id: albumId,
        },
        data: {
          songs: {
            connect: {id: song.id},
          },
        }
      })
    }

    res.status(201).json("song")

  } catch (error) {
    next(error);
  }
}

export const deleteSong = async (req, res, next) => {
  try {
    const {id} = req.params;

    // First find the song to get its album relationship
    const song = await prismaClient.song.findUnique({
      where: {
        id: id
      }
    });

    if (!song) {
      return res.status(404).json({error: "Song not found"});
    }

    // If song is part of an album, update the album's songs relation
    if (song.albumId) {
      await prismaClient.album.update({
        where: {
          id: song.albumId, // Use id instead of albumId unless your schema specifies otherwise
        },
        data: {
          songs: {
            disconnect: {id: song.id},
          },
        },
      });
    }

    // Actually delete the song
    await prismaClient.song.delete({
      where: {
        id: id
      }
    });

    res.status(200).json({message: "Song successfully deleted!"});
  } catch (error) {
    next(error);
  }
}

export const createAlbum = async (req, res, next) => {
  try {
    const {title, artist, releaseYear} = req.body;
    const imageFile = req.files.imageFile;

    const imageURL = await uploadToCloud(imageFile);

    const album = await prismaClient.album.create({
      data: {
        title: title,
        artist: artist,
        releaseYear: parseInt(releaseYear, 10),
        imageUrl: imageURL,
      }
    })

    res.status(201).json("album successfully created!");
  } catch (error) {
    next(error);
  }
}

export const deleteAlbum = async (req, res, next) => {
  try {
    const {id} = req.params;

    const deletedSongs = await prismaClient.song.deleteMany({
      where: {
        albumId: id
      }
    })

    await prismaClient.album.delete({
      where: {
        id: id
      }
    })

    res.status(200).json("album successfully deleted!");
  } catch (error) {
    next(error);
  }
}