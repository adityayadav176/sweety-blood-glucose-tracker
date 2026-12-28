import "dotenv/config";
import { app } from "./src/app.js";
import { PORT } from "./src/envVariables.js";
import { APP_NAME } from "./src/constent.js";

const startServer = () => {
    try {
        app.listen(PORT, () => {
        console.log(`${APP_NAME} is running on port ${PORT}`);
    })
    } catch (error) {
        console.log(`Server staring failed : ${error.message}`);
    }
}

startServer();