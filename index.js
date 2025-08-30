import Server from "./server/config.js";
import router from "./src/routes/colores.routes.js";

const server = new Server();

server.app.use("/api", router);
server.listen();
