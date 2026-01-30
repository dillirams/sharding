
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

function createShardClient(connectionString:string){
    const adapter=new PrismaPg({
        connectionString,
    });
    return new PrismaClient({adapter})
}

export const shardClient=[
    createShardClient(process.env.DB_SHARD_0!),
     createShardClient(process.env.DB_SHARD_1!),
      createShardClient(process.env.DB_SHARD_2!),
       createShardClient(process.env.DB_SHARD_3!)
]