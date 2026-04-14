import store from "primate/orm/store";
import { UserSchema } from "#schema/UserSchema";
import database from "../config/database";

export default store({
  name: "User",
  schema: UserSchema,
  db: database
})
