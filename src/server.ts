import app from "./app.ts";
import { connectDB } from "./config/db.ts";
import { env } from "./config/env.ts";
import { logger } from "./utils/logger.ts";

logger.info(`Running in ${env.NODE_ENV} mode`);

(async () => {
  await connectDB();
  app.listen(env.PORT, () => {
    logger.info(`Server running on port ${env.PORT}`);
  });
})();

