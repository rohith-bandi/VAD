import os
import glob
from moviepy.video.io.ImageSequenceClip import ImageSequenceClip

frames_dir = r"C:\Users\bandi\Downloads\project\backend\Data\ped1\testing\frames\01"
images = sorted(glob.glob(os.path.join(frames_dir, "*.jpg")) + 
                glob.glob(os.path.join(frames_dir, "*.png")) + 
                glob.glob(os.path.join(frames_dir, "*.tif")))

if not images:
    print("No images found in", frames_dir)
    exit(1)

video_path = r"C:\Users\bandi\Downloads\project\frontend\public\sample_video.mp4"

# Create a clip from the images at 25 fps
clip = ImageSequenceClip(images, fps=25)

# Write out an standard browser-compatible H264 MP4 file
clip.write_videofile(video_path, codec="libx264")
print(f"Successfully compiled frames into video: {video_path}")
