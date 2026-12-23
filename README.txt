Program 4 - Git and Multi-Stage Docker Integration (Express.js)

1. Clone and open folder
   git clone https://github.com/haricharanv/p4.git
   cd p4

2. Build Docker image
   docker build -t p4 .

3. Run container
   docker run -d -p 3000:3000 --name p4 p4
   (if port 3000 is busy, use: docker run -d -p 3001:3000 --name p4 p4)

4. Check image and container
   docker images
   docker ps

5. Test output
   curl http://localhost:3000
   or open http://localhost:3000 in browser

6. Git workflow (if creating a new repo from scratch)
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/haricharanv/program-4.git
   git push -u origin main

7. Cleanup
   docker rm -f p4
   docker rmi p4
