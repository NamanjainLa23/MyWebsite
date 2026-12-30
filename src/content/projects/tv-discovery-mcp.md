---
title: TV Discovery MCP
description: An MCP server that lets Claude understand your situation and push themed carousels to a TV home screen in real time. Xperi Hackathon winner, 2026.
tags: [Python, MCP, Claude, ChatGPT, React, Docker, AWS ECS Fargate]
video: /videos/discovery.mp4
github: https://github.com/NamanjainLa23/tv-discovery-mcp
order: 1
---

## The problem
Recommenders learn stable taste, such as the genres you watch. They don't know that you're flying to Paris next month, or that the kids are watching tonight. An assistant often does.

## How it works
- Claude searches a catalog of about 2,000 movies and series through MCP tools.
- It pushes themed carousels, which the React TV app picks up within seconds.
- The model can only push ids that exist in the catalog, so it cannot invent titles.
- Age-rating filters keep the screen suitable for whoever is watching.

The hackathon version used a proprietary discovery API. This repository runs standalone on TMDB data. This product uses the TMDB API but is not endorsed or certified by TMDB.
