import { PrismaClient } from '@prisma/client';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const formData = await req.formData();
    
    const title = formData.get('title');
    const authorName = formData.get('authorName');
    const email = formData.get('email');
    const file = formData.get('file'); // File Blob

    if (!title || !authorName || !email || !file) {
      return new Response(JSON.stringify({ error: 'All fields and file are required' }), { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure uploads directory exists
    const uploadsDir = join(process.cwd(), 'public', 'uploads');
    try {
      await mkdir(uploadsDir, { recursive: true });
    } catch(e) {}

    // Save file locally
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
    const filePath = join(uploadsDir, filename);
    await writeFile(filePath, buffer);
    const pdfUrl = `/uploads/${filename}`;

    const newAbstract = await prisma.abstract.create({
      data: {
        title, authorName, email, pdfUrl
      }
    });

    return new Response(JSON.stringify({ message: 'Abstract submitted successfully', abstract: newAbstract }), { status: 201 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}

export async function GET() {
  try {
    const abstracts = await prisma.abstract.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return new Response(JSON.stringify({ abstracts }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}
