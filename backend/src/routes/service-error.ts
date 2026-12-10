import { t } from "elysia";

export const serviceError = t.Object({
  error: t.Object({ message: t.String(), type: t.String() }),
});
