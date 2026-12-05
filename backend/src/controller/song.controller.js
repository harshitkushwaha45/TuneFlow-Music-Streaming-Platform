import { Song } from "../models/song.model.js";

export const getAllSongs = async (req, res, next) => {
	try {
		// -1 = Descending => newest -> oldest
		// 1 = Ascending => oldest -> newest
		const songs = await Song.find().sort({ createdAt: -1 });
		res.json(songs);
	} catch (error) {
		next(error);
	}
};

export const getFeaturedSongs = async (req, res, next) => {
	try {
		const foshoSong = await Song.findOne({ title: /fosho/i }).select("_id title artist imageUrl audioUrl");
		const sampleSize = foshoSong ? 5 : 6;
		const query = foshoSong ? { _id: { $ne: foshoSong._id } } : {};

		const randomSongs = await Song.aggregate([
			{ $match: query },
			{
				$sample: { size: sampleSize },
			},
			{
				$project: {
					_id: 1,
					title: 1,
					artist: 1,
					imageUrl: 1,
					audioUrl: 1,
				},
			},
		]);

		const songs = foshoSong ? [foshoSong, ...randomSongs] : randomSongs;
		res.json(songs);
	} catch (error) {
		next(error);
	}
};

export const getMadeForYouSongs = async (req, res, next) => {
	try {
		const foshoSong = await Song.findOne({ title: /fosho/i }).select("_id title artist imageUrl audioUrl");
		const sampleSize = foshoSong ? 3 : 4;
		const query = foshoSong ? { _id: { $ne: foshoSong._id } } : {};

		const randomSongs = await Song.aggregate([
			{ $match: query },
			{
				$sample: { size: sampleSize },
			},
			{
				$project: {
					_id: 1,
					title: 1,
					artist: 1,
					imageUrl: 1,
					audioUrl: 1,
				},
			},
		]);

		const songs = foshoSong ? [foshoSong, ...randomSongs] : randomSongs;
		res.json(songs);
	} catch (error) {
		next(error);
	}
};

export const getTrendingSongs = async (req, res, next) => {
	try {
		const songs = await Song.aggregate([
			{
				$sample: { size: 4 },
			},
			{
				$project: {
					_id: 1,
					title: 1,
					artist: 1,
					imageUrl: 1,
					audioUrl: 1,
				},
			},
		]);

		res.json(songs);
	} catch (error) {
		next(error);
	}
};
