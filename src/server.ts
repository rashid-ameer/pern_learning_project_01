import "tsconfig-paths/register";
import app from "@/app";
import { NODE_ENV, PORT } from "@/constants/getEnv";

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} in ${NODE_ENV} mode`);
});
