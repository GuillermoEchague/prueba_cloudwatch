require('dotenv').config();
const AWS = require('aws-sdk');

// Configurar AWS SDK
AWS.config.update({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const cloudwatchlogs = new AWS.CloudWatchLogs();

console.log('AWS_ACCESS_KEY_ID: ',process.env.AWS_ACCESS_KEY_ID);
console.log('AWS_SECRET_ACCESS_KEY: ',process.env.AWS_SECRET_ACCESS_KEY);

const logGroupName = 'MyAppLogs';
const logStreamName = 'AppStream';

async function ensureLogGroupAndStream() {
  try {
    await cloudwatchlogs.createLogGroup({ logGroupName }).promise();
    console.log('Log group creado');
  } catch (err) {
    if (err.code !== 'ResourceAlreadyExistsException') {
      throw err;
    }
  }

  try {
    await cloudwatchlogs.createLogStream({ logGroupName, logStreamName }).promise();
    console.log('Log stream creado');
  } catch (err) {
    if (err.code !== 'ResourceAlreadyExistsException') {
      throw err;
    }
  }
}

let sequenceToken = null;

async function sendLog(message) {
  const params = {
    logEvents: [
      {
        message,
        timestamp: Date.now(),
      },
    ],
    logGroupName,
    logStreamName,
    sequenceToken,
  };

  try {
    const response = await cloudwatchlogs.putLogEvents(params).promise();
    sequenceToken = response.nextSequenceToken;
    console.log('Log enviado');
  } catch (err) {
    console.error('Error al enviar log:', err);
  }
}

(async () => {
  await ensureLogGroupAndStream();
  await sendLog('Hola desde Node.js en CloudWatch');
})();
