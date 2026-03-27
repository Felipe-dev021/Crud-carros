const app = require('./src/app');
const connectmongo = require("./src/config/mongo");

const PORT = 3000;

async function startServer() {
    try {
        await connectmongo();
    } catch (error) {
        console.error("MongoDB indisponivel.");
    }

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta: ${PORT}`);
    });
}

startServer()