// Local storage service for game persistence
const GAMES_KEY = "snooker_games";

export const gameStorageService = {
  // Save a new game
  saveGame: (gameData) => {
    try {
      const games = gameStorageService.getGames();
      const gameWithId = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        ...gameData,
      };
      games.unshift(gameWithId); // Add to beginning (newest first)
      localStorage.setItem(GAMES_KEY, JSON.stringify(games));
      return gameWithId;
    } catch (error) {
      console.error("Error saving game:", error);
      throw error;
    }
  },

  // Get all saved games
  getGames: () => {
    try {
      const games = localStorage.getItem(GAMES_KEY);
      return games ? JSON.parse(games) : [];
    } catch (error) {
      console.error("Error retrieving games:", error);
      return [];
    }
  },

  // Load specific game
  getGame: (gameId) => {
    try {
      const games = gameStorageService.getGames();
      return games.find((g) => g.id === gameId);
    } catch (error) {
      console.error("Error loading game:", error);
      return null;
    }
  },

  // Delete a game
  deleteGame: (gameId) => {
    try {
      const games = gameStorageService.getGames();
      const filtered = games.filter((g) => g.id !== gameId);
      localStorage.setItem(GAMES_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error("Error deleting game:", error);
      throw error;
    }
  },

  // Clear all games
  clearAllGames: () => {
    try {
      localStorage.removeItem(GAMES_KEY);
      return true;
    } catch (error) {
      console.error("Error clearing games:", error);
      throw error;
    }
  },
};
