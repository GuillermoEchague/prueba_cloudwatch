require('dotenv').config();
const {
  CloudWatchLogsClient,
  CreateLogGroupCommand,
  CreateLogStreamCommand,
  PutLogEventsCommand,
} = require('@aws-sdk/client-cloudwatch-logs');

const client = new CloudWatchLogsClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const logGroupName = 'MyAppLogs';
const logStreamName = 'AppStream';

async function ensureLogGroupAndStream() {
  try {
    await client.send(new CreateLogGroupCommand({ logGroupName }));
    console.log('Log group creado');
  } catch (err) {
    if (err.name !== 'ResourceAlreadyExistsException') {
      console.error('Error al crear log group:', err);
    }
  }

  try {
    await client.send(new CreateLogStreamCommand({ logGroupName, logStreamName }));
    console.log('Log stream creado');
  } catch (err) {
    if (err.name !== 'ResourceAlreadyExistsException') {
      console.error('Error al crear log stream:', err);
    }
  }
}

let sequenceToken = null;

async function sendLog(message) {
  const logEvents = [
    {
      message,
      timestamp: Date.now(),
    },
  ];

  const input = {
    logGroupName,
    logStreamName,
    logEvents,
    sequenceToken,
  };

  try {
    const response = await client.send(new PutLogEventsCommand(input));
    sequenceToken = response.nextSequenceToken;
    console.log('Log enviado');
  } catch (err) {
    console.error('Error al enviar log:', err);
  }
}

(async () => {
  await ensureLogGroupAndStream();
  await sendLog('Hola desde Node.js con AWS SDK v3');
})();
