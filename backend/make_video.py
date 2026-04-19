import cv2
import os
import glob

frames_dir = r"C:\Users\bandi\Downloads\project\backend\Data\ped1\testing\frames\01"
images = sorted(glob.glob(os.path.join(frames_dir, "*.jpg")) + 
                glob.glob(os.path.join(frames_dir, "*.png")) + 
                glob.glob(os.path.join(frames_dir, "*.tif")))

if not images:
    print("No images found in", frames_dir)
    exit(1)

frame = cv2.imread(images[0])
if frame is None:
    print("Failed to read first image:", images[0])
    exit(1)
    
height, width, layers = frame.shape

# Save to public folder so it's accessible from frontend directly
video_path = r"C:\Users\bandi\Downloads\project\frontend\public\sample_video.mp4"
fourcc = cv2.VideoWriter_fourcc(*'avc1')
video = cv2.VideoWriter(video_path, fourcc, 25.0, (width, height))

count = 0
for image in images:
    img = cv2.imread(image)
    if img is not None:
        video.write(img)
        count += 1

cv2.destroyAllWindows()
video.release()
print(f"Successfully compiled {count} frames into video: {video_path}")
