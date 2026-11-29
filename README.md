# Overview

This project had the aim of allowing people with vision impairment to be better able to learn from coding videos, where the code displayed on the screen needs to be seen and is rarely voiced or subtitled. The application allows video to be streamed and the text captured off frames at the click (or tab) of a button for display alongside the video with various colour contrasting options, or for converting to speech.  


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

