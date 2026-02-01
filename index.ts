import express from "express";
import { getShardClientByEmail } from "./shardRouter";

const app = express();
app.use(express.json());

app.post("/users", async (req, res) => {
  const {  email, password, name } = req.body;


  const prisma = getShardClientByEmail(email);


  const user = await prisma.user.create({
    data: {
      email,
      password,
      name,
    },
  });

  res.json(user);
});

app.get("/users", async (req, res) => {
  const {  email, password, name } = req.body;


  const prisma = getShardClientByEmail(email);


  const user = await prisma.user.findFirst({
    where: {
      email,
      
    },
  });

  res.json(user);
});


app.listen(3000, ()=>{
    console.log("the app is listening to port 3000");
})
