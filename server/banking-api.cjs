
const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "POST" && req.url === "/chat") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      const { question } = JSON.parse(body);
      const normalizedQuestion = question.toLowerCase();

      // Simulação de erro HTTP 500
      if (normalizedQuestion.includes("simular erro 500")) {
        res.writeHead(500);
        res.end(JSON.stringify({
          error: "Erro interno simulado"
        }));
        return;
      }

      let answer;

      if (normalizedQuestion.includes("saldo")) {
        answer = "Para consultar seu saldo, acesse o aplicativo oficial do banco.";
      } else if (normalizedQuestion.includes("senha")) {
        answer = "Nunca compartilhe sua senha. Utilize os canais oficiais do banco.";
      } else {
        answer = "Não consegui identificar sua solicitação. Entre em contato pelos canais oficiais.";
      }

      res.writeHead(200);
      res.end(JSON.stringify({ answer }));
    });

    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({
    error: "Endpoint não encontrado"
  }));
});

server.listen(3000, () => {
  console.log("Banking API disponível em http://localhost:3000");
});
