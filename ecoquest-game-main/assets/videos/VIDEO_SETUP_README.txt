📹 VIDEO SETUP INSTRUCTIONS
=============================

To add your video to the Solar Flare Academy:

1. **File Location**: 
   Place your video file at: `assets/videos/solar-flare-challenge.mp4`

2. **Supported Formats**:
   - Primary: MP4 (.mp4) - Recommended
   - Alternative: WebM (.webm), OGV (.ogv)

3. **Video Specifications**:
   - **Aspect Ratio**: 16:9 (landscape mode)
   - **Recommended Resolutions**:
     - 1920x1080 (Full HD)
     - 1280x720 (HD)
     - 854x480 (SD)
   - **Duration**: Any length (15-20 minutes recommended for educational content)
   - **File Size**: Keep under 100MB for better loading performance

4. **Video Content Suggestions**:
   - Solar flare phenomena explanation
   - Space weather effects on Earth
   - NASA solar observation missions
   - Interactive space science content
   - Educational space documentaries

5. **How to Change Video**:
   If you want to use a different filename or format, edit the video source in:
   `space-journey.html` at line ~95:
   
   ```html
   <source src="assets/videos/YOUR-VIDEO-NAME.mp4" type="video/mp4">
   ```

6. **Multiple Format Support** (Optional):
   For better browser compatibility, you can add multiple formats:
   
   ```html
   <source src="assets/videos/solar-flare-challenge.mp4" type="video/mp4">
   <source src="assets/videos/solar-flare-challenge.webm" type="video/webm">
   <source src="assets/videos/solar-flare-challenge.ogv" type="video/ogg">
   ```

📝 **Note**: The video player will show setup instructions until a valid video file is detected at the specified path.

🎬 **Current Video Path**: `assets/videos/solar-flare-challenge.mp4`

💡 **Pro Tip**: Test your video by opening the Space Journey Academy page and clicking the play button. If the video doesn't load, check the browser console for error messages.