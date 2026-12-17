
module.exports = class HttpProvider {
  constructor(options = {}) {
    this.config = options.config || {};
    this.url = this.config.url || "http://localhost:3000/chat";
  }

  id() {
    return "ai-quality-lab-http";
  }

  async callApi(prompt) {
    try {
      const response = await fetch(this.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: prompt
        })
      });

      if (!response.ok) {
        return {
    output: `HTTP_STATUS=${response.status}`
  };
}

      const data = await response.json();

      return {
        output: data.answer
      };

    } catch (error) {
      console.error("[HTTP Provider] Erro:", error.message);
      throw error;
    }
  }
};
