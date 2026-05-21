import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Tente colocar a URL diretamente aqui se o env não estiver funcionando
    url: process.env.DATABASE_URL || "postgresql://usuario:senha@localhost:5432/nome_do_banco",
  },
});