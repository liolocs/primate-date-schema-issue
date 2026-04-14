export default async db => {
  await db.schema.create("User", { name: "id", generate: true }, {
    id: "uuid",
    name: "string",
    updated_at: "string",
    created_at: "string"
  });
};
