const { google } = require('googleapis');
const fs = require('fs');
require('dotenv').config({ path: 'C:/credentials/.env' });

const auth = new google.auth.OAuth2(
  process.env.GOOGLE_GENERAL_CLIENT_ID,
  process.env.GOOGLE_GENERAL_CLIENT_SECRET
);
auth.setCredentials({ refresh_token: process.env.GOOGLE_GENERAL_REFRESH_TOKEN });
const drive = google.drive({ version: 'v3', auth });

async function main() {
  const res = await drive.files.create({
    requestBody: {
      name: 'Offline Marketing \u2014 Delhi Learnings & Mumbai-UP Planning (Agent Reference)',
      mimeType: 'application/vnd.google-apps.document',
    },
    media: {
      mimeType: 'text/markdown',
      body: fs.createReadStream('C:/Users/gunee/Downloads/claude code/offline_delhi_review_agent.md'),
    },
    fields: 'id,webViewLink',
  });
  console.log('ID:', res.data.id);
  console.log('URL:', res.data.webViewLink);
}

main().catch(e => { console.error(e.message); process.exit(1); });
