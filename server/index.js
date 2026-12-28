import "dotenv/config";
import { app } from "./src/app.js";
import { PORT } from "./src/envVariables.js";

const startServer = () => {
    try {
        app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
    } catch (error) {
        console.log(`Server staring failed : ${error.message}`);
    }
}

startServer();