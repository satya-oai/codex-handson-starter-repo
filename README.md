# codex-handson-starter-repo
Starter repo for ADs' codex vibe coding session

## Objective
Create a simple web app involving image gen that could help one of your clients. Some ideas for inspiration:
- Product images for ecommerce platforms such as Amazon/Shopee, etc
- Posters for marketing
- Workflow diagram to visualise business process
- Charcter turnaround sheets for movie / anime production

## Setup steps
1. Add your OpenAI API key
   ```bash
   cp .env.example .env
   # then edit .env to set OPENAI_API_KEY
   ```

2. Install frontend and backend dependencies
   ```bash
   (cd backend && npm install)
   (cd frontend && npm install)
   ```

3. Run the backend (TypeScript/Express)
   ```bash
   cd backend
   npm run dev
   ```

4. Run the frontend (Vite + React + TypeScript)
   ```bash
   cd frontend
   npm run dev
   ```

The frontend expects the API at `http://localhost:5000/api/generate` by default. Override with `VITE_API_URL` if your backend runs elsewhere.

## Starter Prompt for Codex
```
## Objective
Your task is to create a simple web app with Python backend and React frontend, that uses OpenAI's image-gen-1 model to edit uploaded image based on user prompt

## Frontend requirements
1. 2 columns, 1 column for taking in the prompt to generate the image, display the image. The other column takes in the generated image, with a prompt, to show the edited image

## Backend requirements
1. Two functions to create and edit image based on image-gen-1 model is available in the utils.py folder
    1. `create_image` generates the image from image-gen-1 model, based on the input prompt and the desired output size. It returns the generated image in bytes format
    2. `edit_image` edits the image based on image-gen-1 model, taking in the editting prompt and the image bytes and returns the edited image in bytes

## Folder access
- edits the code in /backend and /frontend folder. 
- add all the necessary files for setup (e.g., package.json etc) at root folder
- strictly no access / edits in other folders
```

## Output from Starter prompt - based on 5.1-codex-max, medium effort 
![alt text](example.png)
