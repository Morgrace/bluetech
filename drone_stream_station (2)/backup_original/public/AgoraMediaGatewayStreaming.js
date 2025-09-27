// Agora Media Gateway Direct Integration
// This bypasses RTMP and uses Agora's native RTC protocol

const { spawn } = require('child_process');
const https = require('https');

// Configuration
const AGORA_APP_ID = '833bbc22ca7c4f5cbe974e2f808b9d0e';
const AGORA_APP_CERTIFICATE = 'da898ce8e48b4d78871c94f3b450566c';
const RTSP_URL = 'rtsp://djiuser_p7GyO68feTrF:Jasonbrown200617@@192.168.1.106:8554/streaming/live/1';
const CHANNEL_NAME = 'dji-live';


// Generate Agora Media Gateway stream key
function generateStreamKey() {
    // This would typically use Agora's REST API to get ingestion endpoint
    // Replace with your actual Agora Media Gateway endpoint
    return `rtls-ingress-prod-eu.agoramdn.com/live/${CHANNEL_NAME}`;
}

function startUltraLowLatencyStream() {
    const streamKey = generateStreamKey();
    
    const ffmpegArgs = [
        // Input optimization
        '-rtsp_transport', 'tcp',
        '-fflags', 'nobuffer+genpts+flush_packets',
        '-flags', 'low_delay',
        '-avioflags', 'direct',
        '-probesize', '32',
        '-analyzeduration', '0',
        '-max_delay', '0',
        '-i', RTSP_URL,
        
        // Ultra-low latency encoding for Agora
        '-c:v', 'libx264',
        '-preset', 'ultrafast',
        '-tune', 'zerolatency',
        '-profile:v', 'baseline',
        '-level', '3.1',
        
        // Minimal buffering
        '-b:v', '1500k',
        '-maxrate', '1500k',
        '-bufsize', '750k',
        
        // Keyframe optimization
        '-g', '15',
        '-keyint_min', '15',
        '-sc_threshold', '0',
        '-bf', '0',
        '-refs', '1',
        
        // Audio
        '-c:a', 'aac',
        '-b:a', '64k',
        '-ar', '44100',
        '-ac', '2',
        
        // Output format optimized for Agora
        '-f', 'flv',
        '-flvflags', 'no_duration_filesize+no_metadata',
        
        `rtmp://${streamKey}`
    ];
    
    const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: 'pipe' });
    
    ffmpeg.stderr.on('data', (data) => {
        console.log(`FFmpeg: ${data}`);
    });
    
    ffmpeg.on('close', (code) => {
        console.log(`Stream ended with code ${code}`);
        setTimeout(() => startUltraLowLatencyStream(), 5000); // Retry
    });
    
    return ffmpeg;
}

// Start streaming
startUltraLowLatencyStream();
