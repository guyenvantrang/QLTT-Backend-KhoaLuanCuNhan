import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.sinhvien.create({
    data: { masv: 'SV001', hoten: 'Nguyen Van A', email: 'a@gmail.com' },
  });
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
