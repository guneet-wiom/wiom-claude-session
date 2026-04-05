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
  const filePath = 'C:/Users/gunee/Downloads/satyam_offline_review.docx';
  console.log('File exists:', fs.existsSync(filePath));

  const res = await drive.files.create({
    requestBody: {
      name: 'Offline Marketing \u2014 Delhi Learnings & Mumbai-UP Planning',
      mimeType: 'application/vnd.google-apps.document',
    },
    media: {
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      body: fs.createReadStream(filePath),
    },
    fields: 'id,webViewLink',
  });
  console.log('ID:', res.data.id);
  console.log('URL:', res.data.webViewLink);
}

main().catch(e => { console.error(e.message); process.exit(1); });
