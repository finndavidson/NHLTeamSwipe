const apiHost = "https://api.nhle.com"

export default {
    async fetchTeams() {
      try {
        const response = await fetch("https://api.nhle.com/stats/rest/en/team");
        const responseJson = await response.json();
        return responseJson;
      } catch (error) {
        console.error(error);
      }
    },
  };