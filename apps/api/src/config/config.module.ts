import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { resolve } from "node:path";
import { validate } from "./env.validation";

// The workspace root `.env` is the single source of truth. The path is derived
// from this module so it works both from source (apps/api/src/config) and from
// the built output (apps/api/dist/config), regardless of the current directory.
const rootEnvFilePath = resolve(__dirname, "../../../../.env");
// Fallback for running the compiled app from the workspace root.
const cwdEnvFilePath = resolve(process.cwd(), ".env");

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
      envFilePath: [rootEnvFilePath, cwdEnvFilePath],
    }),
  ],
})
export class AppConfigModule {}
