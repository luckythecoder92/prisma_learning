import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const users = await prisma.user.create({
  data:{
    username:"LakshyaCoder",
    firstName:"Lakshya",
    lastName:"Soni",
  }

})