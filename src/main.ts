import * as dotenv from 'dotenv';
import { logger } from './application/logging';
import { web } from './application/web';

dotenv.config();

web.listen(5000, () => {
  logger.info(`listening to http://localhost:${5000}`);
});
