---
title: EchoSeek (Smart Scene Seeker)
description: A voice-driven video player that jumps to the scene you describe and recaps the story so far. Xperi Hackathon winner, 2025.
tags: [Python, FastAPI, FAISS, Amazon Bedrock, Ollama, React]
video: /videos/echoseek.mp4
github: https://github.com/NamanjainLa23/EchoSeek
order: 2
---

## The problem
Viewers remember scenes, not timestamps, but players only let you navigate by time.

## How it works
- Subtitles are embedded and searched with FAISS.
- Scenes without dialogue are described from video frames and indexed separately.
- A spoken recap summarizes the story up to where you are.

Built with teammate Jigyasa Luthra. The hackathon version ran on AWS Bedrock; the current one runs on local open models. It works on one indexed video so far.
