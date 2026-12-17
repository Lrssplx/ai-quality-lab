
module.exports = class EchoProvider {

  id() {
    return 'ai-quality-lab-echo';
  }

  async callApi(prompt) {
    console.log('[AI Quality Lab] Prompt recebido:', prompt);

    return {
      output: `Echo: ${prompt}`
    };
  }
};
