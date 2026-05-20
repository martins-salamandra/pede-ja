import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

async function main() {
  console.log("🧹 Limpando o banco de dados antes de começar...");
  
  // Apaga os dados antigos para não dar erro de duplicidade ao rodar o script
  await prisma.itemPedido.deleteMany({});
  await prisma.pedido.deleteMany({});
  await prisma.produto.deleteMany({});
  await prisma.loja.deleteMany({});
  await prisma.endereco.deleteMany({});
  await prisma.usuario.deleteMany({});

  console.log("🌱 Semeando novos dados de teste para Juquiá...");

  // 1. Criando o Usuário Cliente
  const cliente = await prisma.usuario.create({
    data: {
      nome: "Ivanilson Silva",
      email: "cliente@juquiadelivery.com",
      senha: "password123", // Em produção usaremos hash (bcrypt)
      telefone: "13999991111",
      role: "CLIENTE",
      enderecos: {
        create: {
          rua: "Avenida Brasil",
          numero: "150",
          bairro: "Centro",
          complemento: "Apartamento 2",
          pontoRef: "Perto da praça central de Juquiá",
          padrao: true,
        }
      }
    }
  });

  // 2. Criando o Usuário Motoboy
  await prisma.usuario.create({
    data: {
      nome: "Rodrigo Piloto",
      email: "motoboy@juquiadelivery.com",
      senha: "password123",
      telefone: "13999992222",
      role: "MOTOBOY",
    }
  });

  // 3. Criando o Usuário Lojista (Dono da Loja)
  const lojista = await prisma.usuario.create({
    data: {
      nome: "Carlos Hamburgueiro",
      email: "dono@juquiadelivery.com",
      senha: "password123",
      telefone: "13999993333",
      role: "DONO_LOJA",
    }
  });

  // 4. Criando a Loja vinculada ao Lojista
  const loja = await prisma.loja.create({
    data: {
      nome: "Hamburgueria Vale do Ribeira",
      slug: "hamburgueria-vale-do-ribeira",
      telefone: "1338441122",
      fotoUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60",
      lojaAberta: true,
      donoId: lojista.id,
    }
  });

  // 5. Criando os Produtos do Cardápio
  await prisma.produto.createMany({
    data: [
      {
        nome: "X-Juquiá Monstro",
        preco: 28.50,
        categoria: "Lanches",
        fotoUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60",
        disponivel: true,
        lojaId: loja.id,
      },
      {
        nome: "Porção de Batata Suprema",
        preco: 22.00,
        categoria: "Porções",
        fotoUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60",
        disponivel: true,
        lojaId: loja.id,
      },
      {
        nome: "Coca-Cola Lata 350ml",
        preco: 6.00,
        categoria: "Bebidas",
        fotoUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60",
        disponivel: true,
        lojaId: loja.id,
      },
    ],
  });

  console.log("🚀 Banco de dados populado com sucesso absoluto!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });