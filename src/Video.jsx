import React, { useState } from 'react';
import { createFFmpeg, fetchFile } from '@ffmpeg/ffmpeg';

const ffmpeg = createFFmpeg({ log: true });

function VideoCompressor() {
  const [video, setVideo] = useState(null);
  const [compressedVideo, setCompressedVideo] = useState(null);

  const handleVideoChange = async (e) => {
    const file = e.target.files[0];
    if (!ffmpeg.isLoaded()) await ffmpeg.load();

    ffmpeg.FS('writeFile', file.name, await fetchFile(file));

    await ffmpeg.run(
      '-i', file.name,
      '-vcodec', 'libx264',
      '-crf', '28', // Adjust quality (lower = better quality, bigger size)
      'output.mp4'
    );

    const data = ffmpeg.FS('readFile', 'output.mp4');

    const url = URL.createObjectURL(new Blob([data.buffer], { type: 'video/mp4' }));
    setCompressedVideo(url);
  };

  const handleUpload = () => {
    // convert Blob to File or send it directly using FormData
    console.log('Send to backend');
  };

  return (
    <div>
      <input type="file" accept="video/*" onChange={handleVideoChange} />
      {compressedVideo && (
        <>
          <video controls src={compressedVideo} width="400" />
          <button onClick={handleUpload}>Upload</button>
        </>
      )}
    </div>
  );
}

export default VideoCompressor;
