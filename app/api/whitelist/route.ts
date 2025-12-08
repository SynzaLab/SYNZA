import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'whitelist.json');

// Helper to read data
function getWhitelistData() {
    if (!fs.existsSync(DATA_FILE)) {
        return { emails: [], fakeCount: 0 };
    }
    const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
    try {
        return JSON.parse(fileContent);
    } catch (e) {
        return { emails: [], fakeCount: 0 };
    }
}

// Helper to write data
function saveWhitelistData(data: any) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export async function GET() {
    const data = getWhitelistData();
    // Return either the fake count (if set > 0) or the real count
    const count = data.fakeCount > 0 ? data.fakeCount : data.emails.length;
    return NextResponse.json({ count });
}

export async function POST(request: Request) {
    const body = await request.json();
    const data = getWhitelistData();

    // Admin action to update fake count
    if (body.action === 'update_count') {
        const newCount = parseInt(body.count);
        if (!isNaN(newCount)) {
            data.fakeCount = newCount;
            saveWhitelistData(data);
            return NextResponse.json({ success: true, count: newCount });
        }
        return NextResponse.json({ success: false, error: 'Invalid count' }, { status: 400 });
    }

    // User action to join whitelist
    if (body.email) {
        if (!data.emails.includes(body.email)) {
            data.emails.push(body.email);
            // If we are using real count (fakeCount is 0), we don't need to do anything special
            // If we are using fake count, we might want to increment it too to make it look alive?
            // For now, let's just save.
            if (data.fakeCount > 0) {
                data.fakeCount += 1; // Increment fake count too so it moves
            }
            saveWhitelistData(data);
        }
        const count = data.fakeCount > 0 ? data.fakeCount : data.emails.length;
        return NextResponse.json({ success: true, count });
    }

    return NextResponse.json({ success: false, error: 'Email required' }, { status: 400 });
}
