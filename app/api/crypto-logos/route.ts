import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const logosDir = path.join(process.cwd(), 'public', 'crypto-logos');
    
    // Check if directory exists
    if (!fs.existsSync(logosDir)) {
      // Create directory if it doesn't exist
      fs.mkdirSync(logosDir, { recursive: true });
      return NextResponse.json({ logos: [] });
    }
    
    // Read all files in the directory
    const files = fs.readdirSync(logosDir);
    
    // Filter only PNG files
    const pngFiles = files
      .filter(file => file.toLowerCase().endsWith('.png'))
      .map(file => `/crypto-logos/${file}`);
    
    return NextResponse.json({ logos: pngFiles });
  } catch (error) {
    console.error('Error reading crypto logos:', error);
    return NextResponse.json({ logos: [] });
  }
}
