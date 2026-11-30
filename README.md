# Overview

This project had the aim of allowing people with vision impairment to be better able to learn from coding videos, where the code displayed on the screen needs to be seen and is rarely voiced or subtitled. The application allows video to be streamed and the text captured off frames at the pause of the video or click (or tab) of a button for display alongside the video with various colour contrasting options, or for converting to speech.  


requirements:
Python 3.12+
-  Download Tesseract OCR (this project used version 5.5.3.20260724)
- https://tesseract-ocr.github.io/tessdoc/Installation.html

dependencies = [
    "fastapi[standard]>=0.165.0",
    "numpy>=2.5.5",
    "opencv-python>=5.1.0.95",
    "pytesseract>=0.3.13",
]  


Use:  
1.Store mp4 format videos in a folder (resources),   
2.Select the video with the drop down selection box on the right of screen and hit 'Load Video'   
3. While the video plays, to capture the text in a frame pause the video (or hit 'Capture' and keep it playing at the same time - not for use with screen-reader)  
Options - buttons across the top allow predefined colour schemes and contrast to be set for the text field, for varying vision types and preferences. 

<img width="1063" height="573" alt="image" src="https://github.com/user-attachments/assets/67ff0446-5533-45fc-9dd1-c4bdc43d3018" />

Links:
[persona](/design/persona.md)
[user-stories](/design/user-stories.md)

![img.png](/design/wireframe.png)