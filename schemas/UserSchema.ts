import key from "primate/orm/key";
import p from "pema"

export const UserSchema = {
  id: key.primary(p.uuid),
  name: p.string,
  updated_at: p.string.optional(),
  created_at: p.string
}
