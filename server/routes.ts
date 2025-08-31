import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { ObjectStorageService } from "./objectStorage";
import { insertUserProgressSchema, insertPracticeSettingsSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Instruments
  app.get("/api/instruments", async (req, res) => {
    try {
      const instruments = await storage.getInstruments();
      res.json(instruments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch instruments" });
    }
  });

  // Lesson Paths
  app.get("/api/instruments/:instrumentId/paths", async (req, res) => {
    try {
      const { instrumentId } = req.params;
      const paths = await storage.getLessonPaths(instrumentId);
      res.json(paths);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lesson paths" });
    }
  });

  // Lessons
  app.get("/api/paths/:pathId/lessons", async (req, res) => {
    try {
      const { pathId } = req.params;
      const lessons = await storage.getLessons(pathId);
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lessons" });
    }
  });

  app.get("/api/lessons/:lessonId", async (req, res) => {
    try {
      const { lessonId } = req.params;
      const lesson = await storage.getLesson(lessonId);
      if (!lesson) {
        return res.status(404).json({ message: "Lesson not found" });
      }
      res.json(lesson);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lesson" });
    }
  });

  // Chords
  app.get("/api/chords", async (req, res) => {
    try {
      const { root } = req.query;
      let chords;
      if (root && typeof root === 'string') {
        chords = await storage.getChordsByRoot(root);
      } else {
        chords = await storage.getChords();
      }
      res.json(chords);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chords" });
    }
  });

  // Scales
  app.get("/api/scales", async (req, res) => {
    try {
      const { root } = req.query;
      let scales;
      if (root && typeof root === 'string') {
        scales = await storage.getScalesByRoot(root);
      } else {
        scales = await storage.getScales();
      }
      res.json(scales);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch scales" });
    }
  });

  // Songs
  app.get("/api/songs", async (req, res) => {
    try {
      const { key } = req.query;
      let songs;
      if (key && typeof key === 'string') {
        songs = await storage.getSongsByKey(key);
      } else {
        songs = await storage.getSongs();
      }
      res.json(songs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch songs" });
    }
  });

  // User Progress (simplified for demo - in real app would need authentication)
  app.get("/api/users/:userId/progress", async (req, res) => {
    try {
      const { userId } = req.params;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  app.post("/api/users/:userId/progress", async (req, res) => {
    try {
      const { userId } = req.params;
      const progressData = insertUserProgressSchema.parse({ ...req.body, userId });
      const progress = await storage.updateUserProgress(progressData);
      res.json(progress);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid progress data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  // Practice Settings
  app.get("/api/users/:userId/settings", async (req, res) => {
    try {
      const { userId } = req.params;
      const settings = await storage.getPracticeSettings(userId);
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch practice settings" });
    }
  });

  app.post("/api/users/:userId/settings", async (req, res) => {
    try {
      const { userId } = req.params;
      const settingsData = insertPracticeSettingsSchema.parse({ ...req.body, userId });
      const settings = await storage.updatePracticeSettings(settingsData);
      res.json(settings);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid settings data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update settings" });
    }
  });

  // Improvisation Exercises
  app.get("/api/improv-exercises", async (req, res) => {
    try {
      const { instrumentId } = req.query;
      const exercises = await storage.getImprovExercises(instrumentId as string);
      res.json(exercises);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch improvisation exercises" });
    }
  });

  // Jazz Standards
  app.get("/api/jazz-standards", async (req, res) => {
    try {
      const { key } = req.query;
      let standards;
      if (key && typeof key === 'string') {
        standards = await storage.getJazzStandardsByKey(key);
      } else {
        standards = await storage.getJazzStandards();
      }
      res.json(standards);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch jazz standards" });
    }
  });

  // Classical Pieces
  app.get("/api/classical-pieces", async (req, res) => {
    try {
      const { period } = req.query;
      let pieces;
      if (period && typeof period === 'string') {
        pieces = await storage.getClassicalPiecesByPeriod(period);
      } else {
        pieces = await storage.getClassicalPieces();
      }
      res.json(pieces);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch classical pieces" });
    }
  });

  // Object Storage routes for music collection
  app.post("/api/objects/upload", async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  // Serve uploaded music files
  app.get("/objects/:objectPath(*)", async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error serving object:", error);
      res.status(404).json({ error: "File not found" });
    }
  });

  // Spotify API proxy endpoints (for when user provides API keys)
  app.get("/api/spotify/currently-playing", async (req, res) => {
    try {
      // This would use Spotify API with user's token
      // For now, return mock data
      res.json({
        is_playing: true,
        item: {
          name: "Mad World",
          artists: [{ name: "Gary Jules" }],
          album: { name: "Trading Snakeoil for Wolftickets" },
          duration_ms: 243000
        }
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch current track" });
    }
  });

  app.get("/api/spotify/recent-tracks", async (req, res) => {
    try {
      // This would use Spotify API with user's token
      res.json({
        items: [
          {
            track: {
              name: "Black Hole Sun",
              artists: [{ name: "Soundgarden" }],
              album: { name: "Superunknown" },
              duration_ms: 317000
            },
            played_at: new Date(Date.now() - 3600000).toISOString()
          }
        ]
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recent tracks" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
