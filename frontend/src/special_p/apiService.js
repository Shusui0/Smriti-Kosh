export const apiService = {
  getHeritageItems: async () => {
    try {
      const res = await fetch('/api/heritage');
      if (!res.ok) throw new Error('Network response not ok');
      return await res.json();
    } catch (e) {
      return { data: [] };
    }
  },
  getKnowledgeGraph: async () => {
    try {
      const res = await fetch('/api/graph/tree');
      return await res.json();
    } catch (e) {
      return { data: null };
    }
  }
};

export default apiService;
