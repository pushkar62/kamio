import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@kamio.com' },
    update: {},
    create: {
      email: 'admin@kamio.com',
      name: 'Admin User',
      passwordHash: adminPassword,
      role: 'ADMIN',
    },
  })

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Cricket' },
      update: {},
      create: {
        name: 'Cricket',
        description: 'Custom cricket jerseys for teams and players',
        image: '/cricket-jersey-category.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Football' },
      update: {},
      create: {
        name: 'Football',
        description: 'Professional football jerseys',
        image: '/football-jersey-category.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Esports' },
      update: {},
      create: {
        name: 'Esports',
        description: 'Gaming jerseys for esports teams',
        image: '/esports-jersey-category.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: 'Basketball' },
      update: {},
      create: {
        name: 'Basketball',
        description: 'Custom basketball jerseys',
        image: '/basketball-jersey-category.jpg',
      },
    }),
  ])

  // Create sample products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Custom Cricket Jersey',
        description: 'High-quality custom cricket jersey with sublimation printing',
        price: 799,
        image: '/blue-cricket-jersey-with-name-number-customization.png',
        images: [
          '/blue-cricket-jersey-with-feather-pattern.png',
          '/cricket-jersey-with-eagle-design.png',
        ],
        categoryId: categories[0].id,
        stockQuantity: 100,
        isCustomizable: true,
        customizationOptions: {
          logo: true,
          name: true,
          number: true,
          colors: ['Blue', 'Red', 'Green', 'Yellow'],
          sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Football Team Jersey',
        description: 'Professional football jersey with team customization',
        price: 899,
        image: '/blue-football-jersey-with-arrow-design.png',
        images: [
          '/blue-football-jersey-with-white-stripes.png',
          '/football-players-in-action-with-dramatic-lighting.png',
        ],
        categoryId: categories[1].id,
        stockQuantity: 75,
        isCustomizable: true,
        customizationOptions: {
          logo: true,
          name: true,
          number: true,
          colors: ['Blue', 'Red', 'White', 'Black'],
          sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Esports Gaming Jersey',
        description: 'Modern esports jersey with gaming aesthetics',
        price: 699,
        image: '/black-esports-jersey-with-modern-gaming-design.png',
        images: [
          '/blue-esports-gaming-jersey-with-modern-design.png',
          '/esports-gaming-jersey-collection-with-multiple-col.png',
        ],
        categoryId: categories[2].id,
        stockQuantity: 50,
        isCustomizable: true,
        customizationOptions: {
          logo: true,
          name: true,
          number: true,
          colors: ['Black', 'Blue', 'Red', 'Purple'],
          sizes: ['S', 'M', 'L', 'XL'],
        },
      },
    }),
  ])

  // Create variants for each product
  const variants = await Promise.all([
    // Cricket jersey variants
    prisma.variant.upsert({
      where: { sku: 'CRI-BLU-M-001' },
      update: {
        name: 'Blue Cricket Jersey - M',
        price: 799,
        stock: 25,
        productId: products[0].id,
        size: 'M',
        color: 'Blue',
        image: '/blue-cricket-jersey-with-name-number-customization.png',
        isActive: true,
      },
      create: {
        name: 'Blue Cricket Jersey - M',
        sku: 'CRI-BLU-M-001',
        price: 799,
        stock: 25,
        productId: products[0].id,
        size: 'M',
        color: 'Blue',
        image: '/blue-cricket-jersey-with-name-number-customization.png',
        isActive: true,
      },
    }),
    prisma.variant.upsert({
      where: { sku: 'CRI-RED-L-002' },
      update: {
        name: 'Red Cricket Jersey - L',
        price: 799,
        stock: 20,
        productId: products[0].id,
        size: 'L',
        color: 'Red',
        image: '/cricket-jersey-with-eagle-design.png',
        isActive: true,
      },
      create: {
        name: 'Red Cricket Jersey - L',
        sku: 'CRI-RED-L-002',
        price: 799,
        stock: 20,
        productId: products[0].id,
        size: 'L',
        color: 'Red',
        image: '/cricket-jersey-with-eagle-design.png',
        isActive: true,
      },
    }),
    // Football jersey variants
    prisma.variant.upsert({
      where: { sku: 'FBL-BLU-XL-003' },
      update: {
        name: 'Blue Football Jersey - XL',
        price: 899,
        stock: 15,
        productId: products[1].id,
        size: 'XL',
        color: 'Blue',
        image: '/blue-football-jersey-with-arrow-design.png',
        isActive: true,
      },
      create: {
        name: 'Blue Football Jersey - XL',
        sku: 'FBL-BLU-XL-003',
        price: 899,
        stock: 15,
        productId: products[1].id,
        size: 'XL',
        color: 'Blue',
        image: '/blue-football-jersey-with-arrow-design.png',
        isActive: true,
      },
    }),
    // Esports jersey variants
    prisma.variant.upsert({
      where: { sku: 'ESP-BLK-L-004' },
      update: {
        name: 'Black Esports Jersey - L',
        price: 699,
        stock: 30,
        productId: products[2].id,
        size: 'L',
        color: 'Black',
        image: '/black-esports-jersey-with-modern-gaming-design.png',
        isActive: true,
      },
      create: {
        name: 'Black Esports Jersey - L',
        sku: 'ESP-BLK-L-004',
        price: 699,
        stock: 30,
        productId: products[2].id,
        size: 'L',
        color: 'Black',
        image: '/black-esports-jersey-with-modern-gaming-design.png',
        isActive: true,
      },
    }),
  ])

  console.log('Database seeded successfully!')
  console.log('Admin user created:', admin.email)
  console.log('Categories created:', categories.length)
  console.log('Products created:', products.length)
  console.log('Variants created:', variants.length)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
