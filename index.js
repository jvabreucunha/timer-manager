const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Cria um novo usuário
  const newUser = await prisma.user.create({
    data: {
      name: 'Paulo',
      email: 'pauloclemente@example.com',
    },
  });
  console.log('Novo usuário:', newUser);

  // Busca todos os usuários
  const allUsers = await prisma.user.findMany();
  console.log('Todos os usuários:', allUsers);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });